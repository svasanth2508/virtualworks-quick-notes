// Small fetch wrapper: API/network failures are returned instead of thrown.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) { options.headers["Content-Type"] = "application/json"; options.body = JSON.stringify(body); }
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, data };
  } catch (_error) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Check that the app is running." } };
  }
}
function errorText(data) { return data && typeof data.error === "string" ? data.error : "Something went wrong. Please try again."; }
const form = document.getElementById("note-form");
const textBox = document.getElementById("note-text");
const saveButton = document.getElementById("save");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const empty = document.getElementById("empty");
const count = document.getElementById("note-count");
const charCount = document.getElementById("char-count");
function showMessage(text, isError = false) { message.textContent = text; message.className = isError ? "message error" : "message success"; }
function formatDate(value) {
  const date = new Date(`${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(date);
}
function renderNotes(notes) {
  list.replaceChildren(); empty.hidden = notes.length !== 0;
  count.textContent = `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;
  for (const note of notes) {
    const item = document.createElement("li"); item.className = "note-card";
    const content = document.createElement("p"); content.className = "note-content"; content.textContent = note.text;
    const timestamp = document.createElement("small"); timestamp.className = "note-date"; timestamp.textContent = formatDate(note.created_at);
    item.append(content, timestamp); list.append(item);
  }
}
async function loadNotes() {
  const result = await api("GET", "/notes");
  if (result.ok && Array.isArray(result.data)) renderNotes(result.data);
  else showMessage(errorText(result.data), true);
}
textBox.addEventListener("input", () => { charCount.textContent = `${textBox.value.length}/1000`; });
form.addEventListener("submit", async (event) => {
  event.preventDefault(); saveButton.disabled = true; saveButton.textContent = "Saving…"; message.textContent = "";
  const result = await api("POST", "/notes", { text: textBox.value });
  if (result.ok) {
    textBox.value = ""; charCount.textContent = "0/1000"; showMessage("Your note was saved.");
    await loadNotes(); textBox.focus();
  } else showMessage(errorText(result.data), true);
  saveButton.disabled = false; saveButton.textContent = "Save note";
});
loadNotes();
