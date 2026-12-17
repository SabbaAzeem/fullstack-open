console.log(typeof require);
console.log(typeof module);
console.log(__filename);
console.log(__dirname);

// 1. Why does require work in a CommonJS Node.js file?
// Because Node.js wrap module with a function wrapper automatically, that provides variable that are local to that module, and 'require' is in one of that provided variables.
// That's why 'require' work in CommonJS.


// 2. Why isn't it automatically available in the browser?
// Because JS engine in browser doesn't provide any require function automatically.


// 3. What is the purpose of module variable?
// A reference to the current module, 'module.exports' used for defining what a module exports and makes available through 'require'.



// 4. What do __filename and __dirname represent?
// __filename represents the full path of the current module's file.
// __dirname represents the directory path containing the current module.