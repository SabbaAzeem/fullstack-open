const fs = require("fs");
try {
  const data = fs.readFileSync("01-udemy-node-js-course/00-hello-world/test.txt",'utf-8');
  console.log(data);
} catch (err) {
  console.error(err);
}


// 1. What happens if you remove "utf8" from readFileSync()?
{/* <Buffer 48 65 79 20 6d 79 20 6e 61 6d 65 20 69 73 20 53 61 62 61 20 41 7a 65 65 6d 2e 0d 0a 4d 79 20 66 61 74 68 65 72 20 6e 61 6d 65 20 69 73 20 4d 61 6c 69 ... 211 more bytes> */}


// 2. What type of value does readFileSync() return in each case?
// Hey my name is Saba Azeem.
// My father name is Malik Muhammad Azeem.
// My mother name is Bushra bibi.
// I have 3 sisters and 2 brothers.
// Their names are Iqra, Misbah, Zainab and brothers name are Ameer Ali and Abdul Kareem.
// I love my family.
// I love ALLAH first.


// 3. What happens if the file doesn't exist?
// When file doesn't exist I got this error:
// Error: ENOENT: no such file or directory, open 'C:\Users\hp\Documents\GitHub\fullstack-open\b-notes.txt'
//     at Object.readFileSync (node:fs:621:20)
//     at Object.<anonymous> (c:\Users\hp\Documents\GitHub\fullstack-open\01-udemy-node-js-course\01-Modules\b-built-in-modules.js:3:19)
//     at Module._compile (node:internal/modules/cjs/loader:1934:14)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47 {
//   errno: -4058,
//   code: 'ENOENT',
//   syscall: 'open',
//   path: 'C:\\Users\\hp\\Documents\\GitHub\\fullstack-open\\b-notes.txt'
// }


// 4. Can you read a file from a different directory?
// Yes