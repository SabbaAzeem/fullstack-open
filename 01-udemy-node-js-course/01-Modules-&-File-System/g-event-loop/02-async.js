const fs = require("node:fs");

console.log("Start");

fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("File content:", data);
});

console.log("End");

// ReadFile operation happen at the end, because it is a async(non-blocking) operation, that's why it move to thread pool in event loop.