import { writeFile, readFile, appendFile, unlink } from "node:fs/promises";
import { resolve } from "node:path";

//Write in the file
async function writeNewFile() {
  try {
    const promise = writeFile(
      "01-udemy-node-js-course/01-Modules/test2.txt",
      "This files is created using node.js write function. ",
    );
    await promise;
  } catch (err) {
    console.error("Failed to write file:", err);
  }
}

// Read from the file
async function logFile() {
  try {
    const filePath = resolve("01-udemy-node-js-course/01-Modules/test2.txt");
    const content = await readFile(filePath, { encoding: "utf-8" });
    console.log("Content of the file is:", content);
  } catch (error) {
    console.error("The error while log file:", error);
  }
}

// Update in the file
async function updateFile(){
  try{
    const promise = appendFile('01-udemy-node-js-course/01-Modules/test2.txt',"This is the updated line. ");
    // await promise;
  }catch(error){
    console.error("Error while update the file:",error)
  }
}

// Delete file.
async function deleteFile(){
  try{
    const filePath = resolve('01-udemy-node-js-course/01-Modules','test2.txt');
    const promise = unlink(filePath);
    await promise;
    console.log("File deleted successfully.");
  }catch(error){
    console.error("Error while deleting the file:",error);
  }
}

// await writeNewFile();
// await logFile();
// await updateFile();
// await logFile();

try{
  await deleteFile();
}catch(err){
  console.error("Error while deleting the file:",err);
}