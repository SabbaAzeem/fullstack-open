import { writeFile, readFile } from "node:fs/promises";

//Write in the file
async function writeNewFile() {
  try {
    const promise = writeFile(
      "01-udemy-node-js-course/01-Modules/test2.txt",
      "This files is created using node.js write function",
    );
    await promise;
  } catch (err) {
    console.error("Failed to write file:", err);
  }
}

// Read from the file
async function logFile(){

}
await writeNewFile();
