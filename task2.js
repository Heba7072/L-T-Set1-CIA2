const fs = require('fs');

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log("File contents:", data);
});

console.log("Fetching file... (this prints first)");