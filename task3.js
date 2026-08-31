const fs = require('fs');

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Error reading tasks.txt:", err.message);
    return;
  }
  console.log("Tasks:\n" + data);
});