"""Quick Notes - Flask API backed by a persistent SQLite database."""
import os
import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, jsonify, request

DB_PATH = Path(os.environ.get("DATABASE_PATH", str(Path(__file__).with_name("notes.db"))))
MAX_LENGTH = 1000
app = Flask(__name__)


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with closing(get_db()) as conn, conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY,
            text TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )""")


@app.get("/")
def home():
    return app.send_static_file("index.html")


@app.get("/notes")
def list_notes():
    with closing(get_db()) as conn:
        rows = conn.execute(
            "SELECT id, text, created_at FROM notes ORDER BY id DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.post("/notes")
def add_note():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": 'Send JSON like {"text": "..."}'}), 400

    raw_text = data.get("text")
    if not isinstance(raw_text, str) or not raw_text.strip():
        return jsonify({"error": "Write something before saving."}), 400

    note_text = raw_text.strip()
    if len(note_text) > MAX_LENGTH:
        return jsonify({"error": "Notes can be at most 1000 characters."}), 400

    with closing(get_db()) as conn, conn:
        cursor = conn.execute("INSERT INTO notes (text) VALUES (?)", (note_text,))
        row = conn.execute(
            "SELECT id, text, created_at FROM notes WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
    return jsonify(dict(row)), 201


@app.errorhandler(404)
def not_found(_error):
    if request.path.startswith("/notes"):
        return jsonify({"error": "Endpoint not found."}), 404
    return "Not found", 404


init_db()

if __name__ == "__main__":
    app.run(debug=False, host="0.0.0.0", port=int(os.environ.get("PORT", "5000")) )
