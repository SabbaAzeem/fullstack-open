console.log("Start");

setTimeout(() => {
  console.log("Timer executed");
}, 1000);

const start = Date.now();

while (Date.now() - start < 5) {
  // Intentionally block execution
  console.log("hello",Date.now() - start)
}

console.log("Loop finished");