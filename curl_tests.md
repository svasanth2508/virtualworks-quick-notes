# Testing by hand

```bash
curl http://127.0.0.1:5000/notes
curl -i -X POST http://127.0.0.1:5000/notes -H "Content-Type: application/json" -d '{"text": "hello"}'
curl -i -X POST http://127.0.0.1:5000/notes -H "Content-Type: application/json" -d '{"text": "   "}'
```

Expected: GET returns 200 and a JSON list; POST with text returns 201; POST with only spaces returns 400.
