console.log("Start");

for (let i = 0; i < 5; i++) {
  console.log("Loop:", i);
}

console.log("End");

// All of above actions are blocking, that's why it'll execute synchronously in event loop and doesn't move in thread pool.