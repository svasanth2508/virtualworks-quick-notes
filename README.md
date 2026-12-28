# Quick Notes

Quick Notes is a lightweight note-taking web app for capturing reminders and short thoughts. Notes are saved in a local SQLite database, so they remain available after the Flask server is restarted.

## Built with
- Python 3.10+
- Flask (backend and JSON API)
- SQLite (persistent storage)
- HTML and CSS
- JavaScript Fetch API (asynchronous requests without page reloads)

## Run it on your computer

### Windows (PowerShell)
```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

### macOS / Linux
```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

Open **http://127.0.0.1:5000** in your browser. The SQLite database (`notes.db`) is created automatically beside `app.py` on first run. Set the `PORT` environment variable to use another port.

## API

| Method | Path | Request | Success response |
|---|---|---|---|
| GET | `/notes` | None | `200` — JSON array of notes, newest first |
| POST | `/notes` | JSON: `{"text": "Buy notebook"}` | `201` — the saved note object |

Each note contains `id`, `text`, and `created_at`. POST trims leading/trailing whitespace and rejects invalid JSON, non-object bodies, missing/non-string/blank text, and text longer than 1000 characters with `400` and a JSON `error` message. SQL parameters are used for inserts.

SQLite's `CURRENT_TIMESTAMP` is stored in UTC. The browser converts it to the visitor's local timezone for display.

## How I tested it

With the server running in one terminal, open another terminal in this project folder and run:
```bash
python check_notes.py
```

Then stop and restart the server and run:
```bash
python check_notes.py --after-restart
```

The checker verifies the GET response, rejection of blank notes, successful saves, newest-first ordering, and persistence after restart. Manual request examples are in `curl_tests.md`.

## Project structure

```text
app.py              Flask server, SQLite setup and API routes
static/index.html   Application page
static/style.css    Responsive styling
static/app.js       Fetch requests, validation feedback and note rendering
check_notes.py      Automated API and persistence checker
api_contract.md     Required API behaviour
curl_tests.md       Manual API test examples
```

## What I learned
- How to build JSON API endpoints with Flask.
- How to create and query a persistent SQLite database safely using parameterised SQL.
- How to use JavaScript `fetch()` and async/await to update a page without reloading it.
- How to validate user input on the server and handle HTTP errors in the frontend.
- How to test API behaviour and confirm that data survives a server restart.

## Credits
Built using the supplied VirtualWorks Task 1 starter materials. No external images or icon assets are used. The page uses DM Sans and Manrope from Google Fonts, with system-font fallbacks.


## Deploy online with Render

GitHub Pages cannot run the Flask API or SQLite database. Deploy this repository as a **Render Web Service** instead. The included `render.yaml` configures the Python service and a persistent disk for the SQLite database.

1. Sign in to Render and choose **New → Blueprint**.
2. Connect GitHub and select `svasanth2508/virtualworks-quick-notes`.
3. Render detects `render.yaml`. Review the service and disk settings, then apply/deploy.
4. When the deploy finishes, open the Render service URL. It should show the actual Quick Notes application.
5. Test saving a note, refresh the page, and confirm the note is still shown.

The app uses `DATABASE_PATH=/var/data/notes.db` on Render so the database is stored on the attached persistent disk. The free Render web service plan may not support persistent disks; choose a plan that supports the disk if you need notes to survive redeploys/restarts. Without persistent storage, local SQLite data may be lost when the service is replaced.

**GitHub Pages:** Keep it for repository documentation if desired. It is not the live app URL.

## Application Screenshots

### Quick Notes Application
![Quick Notes Application](screenshots/quick-notes.webp)

### Input Validation
![Empty Note Validation](screenshots/quick-notes-validation.webp)

The application supports saving notes using Flask and SQLite.
Empty notes are rejected with an appropriate validation message.
