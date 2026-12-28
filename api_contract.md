# API contract: Quick Notes

## GET /notes
Returns every note, newest first.

```json
[
  {"id": 2, "text": "Buy notebook", "created_at": "2026-12-07 10:16:02"},
  {"id": 1, "text": "Call Riya", "created_at": "2026-12-07 10:15:40"}
]
```

## POST /notes
Body (JSON): `{"text": "Buy notebook"}`

| Situation | Status | Body |
|---|---|---|
| Saved | 201 Created | the new note object |
| Body is not JSON, or not an object | 400 | JSON error |
| No text, not a string, or only spaces | 400 | JSON error |
| Longer than 1000 characters | 400 | JSON error |

Trim spaces before saving. SQLite CURRENT_TIMESTAMP is UTC. Use parameterised SQL and order newest first.
