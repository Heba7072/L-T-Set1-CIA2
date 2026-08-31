const fs = require('fs');

function saveTaskCallback(task, callback) {
  fs.appendFile('tasks.txt', task + '\n', (err) => {
    if (err) {
      callback(err);
    } else {
      callback(null, "Task saved successfully.");
    }
  });
}

saveTaskCallback("Buy groceries", (err, message) => {
  if (err) {
    console.log("Failed to save task:", err.message);
  } else {
    console.log(message);
  }
});