import sqlite3

def add_onboarded_column():
    try:
        conn = sqlite3.connect('cureblock.db')
        cursor = conn.cursor()
        
        # This command adds the missing column to the existing table
        cursor.execute('ALTER TABLE users ADD COLUMN onboarded INTEGER DEFAULT 0')
        
        conn.commit()
        print("Successfully added 'onboarded' column to users table.")
    except sqlite3.OperationalError:
        print("Column 'onboarded' already exists or table doesn't exist.")
    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    add_onboarded_column()