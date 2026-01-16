from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector as db
from config import DB_USER, DB_PASSWORD, DB_HOST, DB_NAME, ADMIN_EMAIL, ADMIN_PASSWORD

app = Flask(__name__)
CORS(app)

# Database connection
try:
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
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        location VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP NULL
    )
    """)

    # Create tasks table if not exists
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS tasks (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
        priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
        due_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
    """)

    # Add name column if not exists (to handle existing tables without it)
    try:
        cursor.execute("ALTER TABLE users ADD COLUMN name VARCHAR(255) NOT NULL DEFAULT ''")
        con.commit()
    except db.Error as e:
        # Column might already exist, ignore error
        pass

    con.commit()
except db.Error as e:
    print(f"Database connection error: {e}")
    print("Please check your MySQL credentials and ensure MySQL is running.")
    print("Set environment variables: DB_USER, DB_PASSWORD, DB_HOST, DB_NAME")
    exit(1)

@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')
        location = data.get('location')

        if not email or not password:
            return jsonify({'success': False, 'message': 'Email and password are required'})

        cursor.execute("INSERT INTO users (name, email, password, location) VALUES (%s, %s, %s, %s)", (name, email, password, location))
        con.commit()
        return jsonify({'success': True, 'message': 'Account created successfully'})
    except db.IntegrityError:
        return jsonify({'success': False, 'message': 'Account already exists'})
    except Exception as e:
        print(f"Registration error: {e}")
        return jsonify({'success': False, 'message': f'An error occurred: {str(e)}'})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'success': False, 'message': 'Email and password are required'})

    # Check for admin login
    if email == ADMIN_EMAIL and password == ADMIN_PASSWORD:
        return jsonify({'success': True, 'user': {'id': 0, 'email': email, 'role': 'admin'}})

    # Check regular users in database
    cursor.execute("SELECT id, email FROM users WHERE email = %s AND password = %s", (email, password))
    user = cursor.fetchone()

    if user:
        # Update last login
        cursor.execute("UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = %s", (user[0],))
        con.commit()
        return jsonify({'success': True, 'user': {'id': user[0], 'email': user[1], 'role': 'user'}})
    else:
        return jsonify({'success': False, 'message': 'No account matches these credentials. Please register first.'})

@app.route('/tasks', methods=['GET', 'POST'])
def tasks():
    if request.method == 'GET':
        user_email = request.args.get('email')
        if not user_email:
            return jsonify({'success': False, 'message': 'User email required'})

        cursor.execute("SELECT id FROM users WHERE email = %s", (user_email,))
        user = cursor.fetchone()
        if not user:
            return jsonify({'success': False, 'message': 'User not found'})

        cursor.execute("SELECT id, title, description, status, priority, due_date, created_at FROM tasks WHERE user_id = %s ORDER BY created_at DESC", (user[0],))
        tasks_data = cursor.fetchall()
        tasks_list = []
        for task in tasks_data:
            tasks_list.append({
                'id': task[0],
                'title': task[1],
                'description': task[2],
                'status': task[3],
                'priority': task[4],
                'due_date': task[5].isoformat() if task[5] else None,
                'created_at': task[6].isoformat()
            })
        return jsonify({'success': True, 'tasks': tasks_list})

    elif request.method == 'POST':
        data = request.get_json()
        user_email = data.get('email')
        title = data.get('title')
        description = data.get('description', '')
        status = data.get('status', 'pending')
        priority = data.get('priority', 'medium')
        due_date = data.get('due_date')

        if not user_email or not title:
            return jsonify({'success': False, 'message': 'User email and title are required'})

        cursor.execute("SELECT id FROM users WHERE email = %s", (user_email,))
        user = cursor.fetchone()
        if not user:
            return jsonify({'success': False, 'message': 'User not found'})

        cursor.execute("INSERT INTO tasks (user_id, title, description, status, priority, due_date) VALUES (%s, %s, %s, %s, %s, %s)",
                       (user[0], title, description, status, priority, due_date))
        con.commit()
        task_id = cursor.lastrowid
        return jsonify({'success': True, 'task_id': task_id})

@app.route('/tasks/<int:task_id>', methods=['PUT', 'DELETE'])
def task_detail(task_id):
    if request.method == 'PUT':
        data = request.get_json()
        title = data.get('title')
        description = data.get('description')
        status = data.get('status')
        priority = data.get('priority')
        due_date = data.get('due_date')

        cursor.execute("UPDATE tasks SET title = %s, description = %s, status = %s, priority = %s, due_date = %s WHERE id = %s",
                       (title, description, status, priority, due_date, task_id))
        con.commit()
        return jsonify({'success': True})

    elif request.method == 'DELETE':
        cursor.execute("DELETE FROM tasks WHERE id = %s", (task_id,))
        con.commit()
        return jsonify({'success': True})

@app.route('/admin/stats', methods=['GET'])
def admin_stats():
    """Get admin dashboard statistics"""
    try:
        # Total users
        cursor.execute("SELECT COUNT(*) FROM users")
        total_users = cursor.fetchone()[0]

        # Total tasks
        cursor.execute("SELECT COUNT(*) FROM tasks")
        total_tasks = cursor.fetchone()[0]

        # Completed tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE status = 'completed'")
        completed_tasks = cursor.fetchone()[0]

        # Pending tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE status = 'pending'")
        pending_tasks = cursor.fetchone()[0]

        # In progress tasks
        cursor.execute("SELECT COUNT(*) FROM tasks WHERE status = 'in_progress'")
        in_progress_tasks = cursor.fetchone()[0]

        # Users online (last login in last 24 hours)
        cursor.execute("SELECT COUNT(*) FROM users WHERE last_login > DATE_SUB(NOW(), INTERVAL 24 HOUR)")
        active_users = cursor.fetchone()[0]

        return jsonify({
            'success': True,
            'total_users': total_users,
            'total_tasks': total_tasks,
            'completed_tasks': completed_tasks,
            'pending_tasks': pending_tasks,
            'in_progress_tasks': in_progress_tasks,
            'active_users': active_users,
            'completion_rate': round((completed_tasks / total_tasks * 100) if total_tasks > 0 else 0, 2)
        })
    except Exception as e:
        print(f"Admin stats error: {e}")
        return jsonify({'success': False, 'message': str(e)})

@app.route('/user/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """Get user details by ID"""
    try:
        cursor.execute("SELECT id, name, email FROM users WHERE id = %s", (user_id,))
        user = cursor.fetchone()
        if user:
            return jsonify({
                'success': True,
                'user': {
                    'id': user[0],
                    'name': user[1],
                    'email': user[2]
                }
            })
        return jsonify({'success': False, 'message': 'User not found'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)})

@app.route('/user/email/<email>', methods=['GET'])
def get_user_by_email(email):
    """Get user details by email"""
    try:
        cursor.execute("SELECT id, name, email FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        if user:
            return jsonify({
                'success': True,
                'user': {
                    'id': user[0],
                    'name': user[1],
                    'email': user[2]
                }
            })
        return jsonify({'success': False, 'message': 'User not found'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)})

@app.route('/admin/users', methods=['GET'])
def get_all_users():
    """Get all users for admin dashboard"""
    try:
        cursor.execute("SELECT id, name, email, location, created_at, last_login FROM users ORDER BY created_at DESC")
        users_data = cursor.fetchall()
        users_list = []
        for user in users_data:
            users_list.append({
                'id': user[0],
                'name': user[1] or 'N/A',
                'email': user[2],
                'location': user[3] or 'Unknown',
                'created_at': user[4].isoformat() if user[4] else None,
                'last_login': user[5].isoformat() if user[5] else None
            })
        return jsonify({'success': True, 'users': users_list})
    except Exception as e:
        print(f"Get all users error: {e}")
        return jsonify({'success': False, 'message': str(e)})

if __name__ == '__main__':
    try:
        app.run(debug=True, port=5000)
    finally:
        cursor.close()
        con.close()
