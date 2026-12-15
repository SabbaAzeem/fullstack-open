const readLinePromises = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const fs = require("node:fs/promises");
const path = require("path");

const rl = readLinePromises.createInterface({ input, output });
const StoragePath = path.join(__dirname, "storage.json");

async function deleteNotes() {
  let notes = [];

  try {
    const data = await fs.readFile(StoragePath, "utf-8");
    notes = JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      console.log("No notes yet."); // NO file exist, nothing to delete
      return;
    }
    throw err;
  }

  if (notes.length === 0) {
    console.log("No notes to delete."); // File exist with empty array
    return;
  }

  console.log("Tell me the no of note, do you want to delete, if any?");

  // 1. Show no list
  notes.forEach((note, index) => {
    console.log(`${index + 1}: ${note.title}`);
  });

  // 2. Ask note no
  const choice = await rl.question("Delete which no: ");

  // 3. Remove it and save
  const index = Number(choice) - 1; // Convert to 0-based array index
  if (Number.isNaN(index) || index < 0 || index >= notes.length) {
    console.log("Invalid number.");
    return;
  }
  const removed = notes.splice(index, 1); // remove 1 item at that position, splice return an array of deleted elements
  console.log(`Deleted: ${removed[0].title}`);

  await fs.writeFile(StoragePath, JSON.stringify(notes, null, 2));
}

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
  // delete note
  await deleteNotes();
  rl.close();
}
main().catch(console.error);
