require("fs");
require("./math");
require("is-odd");
// require("./test");

// - What does ./ mean?
// It means look in the same directory.

// - What does ../ mean?
// It means look outer directory one step.

// - What is the node_modules directory?
// node_modules directory contains package code of installed packages and also dependencies or sub-dependencies if package have .

// - How does Node.js resolve a relative path versus a package name?
// Node examine first character of the string to decide where to look, for relative path it resolves relative to the directory of the file making the call. It checks for exact file match then extension.
// For package name node first check whether or not it is built in module, if not then it check './node-modules', then '../node-modules' walking up to the parent until find the package. 