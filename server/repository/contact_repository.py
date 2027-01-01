from connection.connection import get_db_connection

def get_all_contacts():
    conn = get_db_connection()
    contacts = conn.execute("SELECT * FROM contacts").fetchall()
    conn.close()
    return [dict(contact) for contact in contacts]

def get_contact_by_id(contact_id):
    conn= get_db_connection()
    contact = conn.execute(
        "SELECT * FROM contacts WHERE id = ?", (contact_id)
    ).fetchone()
    conn.close()
    return dict(contact) if contact else None

def get_contact_by_email(email):
    conn = get_db_connection()
    contact = conn.execute(
        "SELECT * FROM contacts WHERE email = ?", (email,)
    ).fetchone()
    conn.close()
    return dict(contact) if contact else None

def create_contact(contact_data):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO contacts (name, email, phone, company, message)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            contact_data["name"],
            contact_data["email"],
            contact_data.get("phone", ""),
            contact_data.get("company", ""),
            contact_data.get("message", ""),
        ),
    )
    conn.commit()
    conn.close()

def update_contact(contact_id, contact_data):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        UPDATE contacts
        SET name = ?, email = ?, phone = ?, company = ?, message = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
        """,
        (
            contact_data["name"],
            contact_data["email"],
            contact_data.get("phone"),
            contact_data.get("company"),
            contact_data.get("message"),
            contact_id,
        ),
    )
    conn.commit()
    conn.close()

def delete_contact(contact_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM contacts WHERE id = ?", (contact_id,))
    conn.commit()
    conn.close()
