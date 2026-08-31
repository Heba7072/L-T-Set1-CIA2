const fs = require('fs').promises;

function saveTaskPromise(task) {
  return fs.appendFile('tasks.txt', task + '\n');
}

saveTaskPromise("Call plumber")
  .then(() => console.log("Task saved successfully."))
  .catch((err) => console.log("Failed to save task:", err.message));