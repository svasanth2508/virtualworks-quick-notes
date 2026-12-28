# SQLite in Python, the safe way

Use parameterised SQL placeholders rather than string interpolation.

```python
cur = conn.execute("INSERT INTO notes (text) VALUES (?)", (note_text,))
new_id = cur.lastrowid
```

Build the database path from the script folder with `Path(__file__).with_name("notes.db")` so it remains stable regardless of the working directory. Do not use an in-memory database for persistent notes.
