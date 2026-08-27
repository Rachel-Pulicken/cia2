const fs = require("fs");
const fsPromises = require("fs").promises;
// Task 1
console.log("Task Logger Started");

// Task 2
fs.readFile("tasks.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading file.");
    return;
  }
  console.log("File Contents:");
  console.log(data);
});
console.log("Reading file... This prints before file contents.");

// Task 3:
fs.readFile("tasks.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading tasks.txt:", err.message);
    return;
  }

  console.log("Tasks from tasks.txt:");
  console.log(data);
});

// Task 4
const currentTime = new Date().toLocaleString();
console.log("Timestamp:", currentTime);

// Task 5
const task = process.argv[2] || "No Task Entered";
console.log("Task:", task);
process.stdout.write("Save task? (y/n): ");
process.stdin.on("data", (input) => {
  const answer = input.toString().trim().toLowerCase();

  if (answer === "y") {
    console.log("Task saved.");
  } else {
    console.log("Task not saved.");
  }

  process.stdin.pause();
});

// Task 6
console.log("Nodemon is monitoring logger.js");

// Task 7
const taskName = "Complete CIA Practical";
console.log("Debugged Task:", taskName);

// Task 8
function saveTaskCallback(task, callback) {
  fs.appendFile("tasks.txt", task + "\n", (err) => {
    callback(err);
  });
}
saveTaskCallback(task, (err) => {
  if (err) {
    console.log("Callback: Failed to save task.");
  } else {
    console.log("Callback: Task saved successfully.");
  }
});

// ==========================================
// Task 9
setTimeout(() => {
  console.log("Reminder: Review your tasks.");
}, 5000);

const interval = setInterval(() => {
  fs.readFile("tasks.txt", "utf8", (err, data) => {
    if (err) return;

    const count = data
      .split("\n")
      .filter((line) => line.trim() !== "").length;

    console.log("Tasks Logged So Far:", count);
  });
}, 3000);

setTimeout(() => {
  clearInterval(interval);
  console.log("Stopped counting tasks.");
}, 15000);

// ==========================================
// Task 10: Promise Version using fs.promises
// ==========================================

function saveTaskPromise(task) {
  return fsPromises.appendFile("tasks.txt", task + "\n");
}

saveTaskPromise(task + " (Promise)")
  .then(() => {
    console.log("Promise: Task saved successfully.");
  })
  .catch((err) => {
    console.log("Promise Error:", err.message);
  });