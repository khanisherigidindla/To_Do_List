import mysql.connector as db
from details import DB_USER, DB_PASSWORD, DB_HOST, DB_NAME

# Database connection
con = db.connect(
    user=DB_USER,
    password=DB_PASSWORD,
    host=DB_HOST,
    database=DB_NAME
)

cursor = con.cursor()

# Create users table if not exists
cursor.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
)
""")

con.commit()

def register_user(name, email, password, location):
    try:
        cursor.execute("INSERT INTO users (name, email, password, location) VALUES (%s, %s, %s, %s)", (name, email, password, location))
        con.commit()
        return True
    except db.IntegrityError:
        return False  # Email already exists

def login_user(email, password):
    cursor.execute("SELECT id, email FROM users WHERE email = %s AND password = %s", (email, password))
    user = cursor.fetchone()
    if user:
        # Update last login
        cursor.execute("UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = %s", (user[0],))
        con.commit()
        return {'id': user[0], 'email': user[1]}
    return None


