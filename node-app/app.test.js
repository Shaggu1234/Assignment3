
const {
    addNumbers,
    applicationStatus
} = require("./app");

const assert = require("node:assert/strict");

assert.equal(addNumbers(10, 20), 30);

assert.equal(
    applicationStatus(),
    "Node.js application is running successfully"
);

assert.equal(addNumbers(-5, 10), 5);

console.log("All Node.js tests passed successfully!");
