const readLinePromises = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const fs = require("node:fs/promises");
const path = require("path");

const rl = readLinePromises.createInterface({ input, output });
const StoragePath = path.join(__dirname, "storage.json");

async function saveNote(note) {
  let notes = [];
  try {
    const data = await fs.readFile(StoragePath, "utf-8");
    notes = JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      notes = []; // expected: first run, no file yet
    } else {
      throw err; // unexpected: corrupted file, permission error, etc.
    }
  }

  notes.push(note);

  await fs.writeFile(StoragePath, JSON.stringify(notes, null, 2));
}

// read notes
async function readNotes() {
  let notes = [];
  try {
    notes = await fs.readFile(StoragePath, "utf-8");
  } catch (err) {
    if (err.code === "ENOENT") {
      notes = []; // expected: first run, no file yet
    } else {
      throw err; // unexpected: corrupted file, permission error, etc.
    }
  }
  return notes;
}

async function main() {
  // Read notes from the storage
  const notes = await readNotes();
  console.log("Previous saved notes are: ", notes);
  // get input from the user
  const title = await rl.question("Title: ");
  const description = await rl.question("Description: ");
  const note = {
    title,
    description,
  };

  //save note in the storage
  await saveNote(note);
  console.log("Note saved: ", note);
  rl.close();
}
main().catch(console.error);
