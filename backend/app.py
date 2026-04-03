from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import bcrypt

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

def get_db_connection():
    conn = sqlite3.connect('cureblock.db')
    
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password BLOB,
        role TEXT,
        onboarded INTEGER DEFAULT 0
    )
    ''')

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS children (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        parent_email TEXT,
        name TEXT,
        age INTEGER,
        location TEXT DEFAULT 'Home',
        status TEXT DEFAULT 'safe'
    )
    ''')

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS safezones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        parent_email TEXT,
        name TEXT,
        radius INTEGER DEFAULT 200
    )
    ''')

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        parent_email TEXT,
        message TEXT,
        time TEXT,
        read INTEGER DEFAULT 0
    )
    ''')

    conn.commit()
    conn.close()

init_db()

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'parent')

    if not name or not email or not password:
        return jsonify({"message": "All fields required"}), 400

    hashed_pw = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO users (name, email, password, role, onboarded) VALUES (?, ?, ?, ?, 0)",
            (name, email, hashed_pw, role)
        )
        conn.commit()
        conn.close()
        return jsonify({"message": "User registered successfully"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"message": "User already exists"}), 400
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    requested_role = data.get('role') 
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM users WHERE email=?", (email,))
        user = cursor.fetchone()
        conn.close()

        if user:
            stored_password = user['password']
            db_role = user['role']
            
            if bcrypt.checkpw(password.encode('utf-8'), stored_password):
                
                if requested_role and db_role != requested_role:
                    return jsonify({"message": f"This account is registered as a {db_role}."}), 403

                return jsonify({
                    "message": "Login successful",
                    "role": db_role,
                    "name": user['name']
                })

        return jsonify({"message": "Invalid email or password"}), 401
    except Exception as e:
        return jsonify({"message": "Server error during login"}), 500

@app.route('/add-child', methods=['POST'])
def add_child():
    data = request.json
    parent_email = data.get('email')
    name = data.get('name')
    age = data.get('age')

    if not parent_email or not name:
        return jsonify({"message": "Missing information"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO children (parent_email, name, age) VALUES (?, ?, ?)",
        (parent_email, name, age)
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Child added"})

@app.route('/add-safezone', methods=['POST'])
def add_safezone():
    data = request.json
    parent_email = data.get('email')
    name = data.get('name')
    radius = data.get('radius', 200)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO safezones (parent_email, name, radius) VALUES (?, ?, ?)",
        (parent_email, name, radius)
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Safe zone added"})

@app.route('/complete-onboarding', methods=['POST'])
def complete_onboarding():
    data = request.json
    email = data.get('email')
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE users SET onboarded=1 WHERE email=?", (email,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Onboarding complete"})

@app.route('/dashboard', methods=['GET'])
def get_dashboard():
    email = request.args.get('email')
    if not email:
        return jsonify({"message": "Email is required"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        
        cursor.execute("SELECT onboarded FROM users WHERE email=?", (email,))
        user_row = cursor.fetchone()
        onboarded = bool(user_row['onboarded']) if user_row else False

        
        cursor.execute("SELECT id, name, age, location, status FROM children WHERE parent_email=?", (email,))
        children = [
            {"id": str(r['id']), "name": r['name'], "age": r['age'], "location": r['location'] or "Home", "status": r['status'] or "safe"} 
            for r in cursor.fetchall()
        ]

        
        cursor.execute("SELECT id, name, radius FROM safezones WHERE parent_email=?", (email,))
        safezones = [
            {"id": str(r['id']), "name": r['name'], "radius": r['radius']} 
            for r in cursor.fetchall()
        ]

        
        cursor.execute("SELECT id, message, time, read FROM alerts WHERE parent_email=? ORDER BY id DESC LIMIT 10", (email,))
        alerts = [
            {"id": str(r['id']), "message": r['message'], "time": r['time'] or "Just now", "read": bool(r['read'])} 
            for r in cursor.fetchall()
        ]

        conn.close()

        return jsonify({
            "onboarded": onboarded,
            "children": children,
            "safezones": safezones,
            "alerts": alerts
        })
    except Exception as e:
        print(f"Dashboard Error: {e}")
        return jsonify({"message": "Error loading dashboard data"}), 500
    
    

if __name__ == '__main__':
    # Use 0.0.0.0 to ensure it's accessible within your local network/dev environment
    app.run(debug=True, port=5000)