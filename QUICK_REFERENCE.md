# Quick Reference Guide - Database Integration

## 🚀 Getting Started (5 Minutes)

### Step 1: Ensure MySQL is Running
```bash
# Windows (Command Prompt)
mysql -u root -p

# Mac/Linux
sudo systemctl start mysql

# Then run the database
mysql -u root -p django
```

### Step 2: Verify Tables Exist
```sql
-- Check users table
SELECT * FROM users;

-- Check tasks table
SELECT * FROM tasks;
```

### Step 3: Start Backend
```bash
cd c:\Users\khani\Documents\To_Do_List
python app.py
# Should see: Running on http://localhost:5000
```

### Step 4: Start Frontend
```bash
# In another terminal
npm start
# Should open http://localhost:3000
```

---

## 📋 Common Tasks

### Create a Test User
```sql
INSERT INTO users (name, email, password, location) 
VALUES ('Test User', 'test@example.com', 'TestPassword123', 'Test City');

-- View the created user
SELECT * FROM users WHERE email='test@example.com';
```

### Check User's Tasks
```sql
SELECT t.id, t.title, t.status, t.created_at, t.updated_at 
FROM tasks t
JOIN users u ON t.user_id = u.id
WHERE u.email='test@example.com';
```

### Get Admin Statistics
```bash
# Via API
curl http://localhost:5000/admin/stats

# Result should show:
# {
#   "success": true,
#   "total_users": X,
#   "total_tasks": Y,
#   "completed_tasks": Z,
#   "completion_rate": P%
# }
```

### Check Active Users (Last 24 Hours)
```sql
SELECT name, email, last_login FROM users 
WHERE last_login > DATE_SUB(NOW(), INTERVAL 24 HOUR);
```

### Get Task Completion Rate
```sql
SELECT 
    COUNT(*) as total_tasks,
    SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) as completed,
    ROUND((SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) as completion_rate
FROM tasks;
```

---

## 🔍 Debugging Guide

### Issue: Frontend Can't Connect to Backend
**Check:**
```bash
# Is Flask running?
# Terminal should show: "Running on http://localhost:5000"

# Is CORS enabled?
# In app.py: CORS(app) should be present

# Check network tab in browser DevTools (F12)
```

### Issue: User Registration Fails
**Check:**
```bash
# Is MySQL running?
mysql -u root -p -e "SELECT 1;"

# Are database credentials correct?
# Check config.py matches your MySQL setup

# Check error message in Flask terminal
```

### Issue: Tasks Not Appearing
**Check:**
```sql
-- Verify user exists
SELECT id FROM users WHERE email='your@email.com';

-- Verify tasks for that user
SELECT * FROM tasks WHERE user_id=<user_id>;

-- Check foreign key constraint
SHOW CREATE TABLE tasks\G
```

### Issue: Admin Stats Not Updating
**Check:**
```bash
# Manual API test
curl http://localhost:5000/admin/stats

# Check Flask console for errors
# Check MySQL connection in app.py
```

---

## 📊 Data Model Visualization

```
USERS TABLE
┌──────┬──────────┬────────────────────┬──────────────┬──────────┬──────────────┬─────────────┐
│ id   │ name     │ email              │ password     │ location │ created_at   │ last_login  │
├──────┼──────────┼────────────────────┼──────────────┼──────────┼──────────────┼─────────────┤
│ 1    │ John Doe │ john@example.com   │ John12345    │ New York │ 2026-01-16   │ 2026-01-16  │
│ 2    │ Jane Doe │ jane@example.com   │ Jane67890    │ Los Angeles │ 2026-01-16 │ 2026-01-16  │
└──────┴──────────┴────────────────────┴──────────────┴──────────┴──────────────┴─────────────┘

TASKS TABLE
┌────┬─────────┬───────────────┬──────────────┬────────┬──────────┬──────────────┬────────────┬────────────┐
│ id │ user_id │ title         │ description  │ status │ priority │ due_date     │ created_at │ updated_at │
├────┼─────────┼───────────────┼──────────────┼────────┼──────────┼──────────────┼────────────┼────────────┤
│ 1  │ 1       │ Complete Project │ Do it... │ pending│ high     │ 2026-01-20   │ 2026-01-16 │ 2026-01-16 │
│ 2  │ 1       │ Fix Bugs      │ Bug fixes... │ completed│medium  │ 2026-01-19   │ 2026-01-15 │ 2026-01-16 │
│ 3  │ 2       │ Review Code   │ Code review..│ in_progress │ medium │ 2026-01-22 │ 2026-01-16 │ 2026-01-16 │
└────┴─────────┴───────────────┴──────────────┴────────┴──────────┴──────────────┴────────────┴────────────┘

RELATIONSHIP: user_id in tasks references id in users
john@example.com (id=1) → has 2 tasks
jane@example.com (id=2) → has 1 task
```

---

## 🎯 User ID Display Format

### On Add Task Page
```
User Email:  john@example.com
User ID:     5 (from database)
Display:     john@example.com@5

Visual: [john@example.com@5] ← Purple gradient badge
```

### Database Mapping
```
Email in Database       →  User ID  →  Display Format
john@example.com       →  5        →  john@example.com@5
sarah.smith@mail.com   →  12       →  sarah.smith@mail.com@12
test@test.com          →  1        →  test@test.com@1
```

---

## 📱 Frontend to Backend Communication

### Registration Flow
```
User Input (Register.js)
  ↓
name, email, password, location
  ↓
POST /register
  ↓
Backend checks email unique
  ↓
INSERT INTO users
  ↓
Response: {"success": true}
  ↓
Redirect to login
```

### Task Creation Flow
```
User Creates Task (AddTask.js)
  ↓
1. Fetch /user/email/<email> → Get user ID
2. Display email@userid
  ↓
User fills: title, description, priority, due_date
  ↓
POST /tasks with {email, title, description, ...}
  ↓
Backend:
  1. Query users table to get user_id from email
  2. INSERT into tasks with user_id
  3. MySQL auto-sets created_at, updated_at
  ↓
Response: {"success": true, "task_id": 5}
  ↓
Show success message
Task appears in lists
```

### Admin Dashboard Flow
```
Admin Opens Dashboard (AdminDashboardPro.js)
  ↓
GET /admin/stats (every 5 seconds)
  ↓
Backend Queries:
  1. SELECT COUNT(*) FROM users
  2. SELECT COUNT(*) FROM tasks
  3. SELECT COUNT(*) FROM tasks WHERE status='completed'
  4. SELECT COUNT(*) FROM tasks WHERE last_login > 24h
  5. Calculate completion_rate
  ↓
Response: {total_users: 5, total_tasks: 20, ...}
  ↓
Frontend Updates Dashboard Display
  ↓
Wait 5 seconds, repeat
```

---

## 🔐 Important Passwords/Credentials

```
MySQL:
  User: root
  Password: (set during MySQL installation)
  Database: django

Admin Account:
  Email: khanishram@gmail.com
  Password: Admin@123
  
Test Account (after registration):
  Email: test@example.com
  Password: Password123
```

---

## 📈 Key Performance Metrics

### Expected Queries per Action

| Action | Queries | Time |
|--------|---------|------|
| Register | 1 INSERT | ~50ms |
| Login | 1 SELECT, 1 UPDATE | ~50ms |
| Create Task | 1 SELECT, 1 INSERT | ~75ms |
| Get Tasks | 1 SELECT | ~50ms |
| Modify Task | 1 UPDATE | ~50ms |
| Admin Stats | 5+ SELECT | ~100ms |

### Database Indexes (Recommended)
```sql
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_task_user_id ON tasks(user_id);
CREATE INDEX idx_task_status ON tasks(status);
```

---

## 🛠️ Troubleshooting Commands

### Check MySQL Status
```bash
# Windows
mysql -u root -p -e "SELECT 1;"

# Mac/Linux
sudo systemctl status mysql
```

### Check Flask Port
```bash
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000
```

### Check Database Connection
```bash
# In Flask terminal, should show no errors
# Error: "MySQL connection failed" → Check credentials in config.py
# Error: "Table not found" → Run: python app.py (creates tables)
```

### View Error Logs
```bash
# Flask Terminal: Shows API errors
# Browser Console: F12 → Console tab → Shows frontend errors
# MySQL: Check MySQL error log in data directory
```

---

## 💡 Pro Tips

1. **Enable Query Logging**: See all MySQL queries
   ```sql
   SET GLOBAL general_log = 'ON';
   ```

2. **Clear All Data**: Start fresh (careful!)
   ```sql
   DELETE FROM tasks;
   DELETE FROM users;
   ALTER TABLE tasks AUTO_INCREMENT = 1;
   ALTER TABLE users AUTO_INCREMENT = 1;
   ```

3. **Backup Database**:
   ```bash
   mysqldump -u root -p django > backup.sql
   ```

4. **Restore Database**:
   ```bash
   mysql -u root -p django < backup.sql
   ```

5. **Monitor Real-time Updates**:
   ```sql
   -- Run in MySQL terminal
   SELECT * FROM users;
   -- Create new user in app
   -- Run again to see new entry (instant)
   ```

---

## 📞 Support

**If something doesn't work:**
1. Check browser console (F12)
2. Check Flask terminal for errors
3. Check MySQL is running
4. Verify credentials in config.py
5. Check database tables exist
6. Review IMPLEMENTATION_CHECKLIST.md for testing steps

**Files to Reference:**
- DATABASE_SETUP.md - Complete schema
- IMPLEMENTATION_CHECKLIST.md - Testing guide
- IMPLEMENTATION_COMPLETE_SUMMARY.txt - Overview
- This file - Quick reference
