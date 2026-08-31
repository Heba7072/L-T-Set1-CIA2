const task = process.argv[2];
console.log(`Task received: ${task}`);

process.stdin.setEncoding('utf8');
console.log(`Save task "${task}"? (y/n)`);

process.stdin.on('data', (input) => {
  const answer = input.trim().toLowerCase();
  if (answer === 'y') {
    console.log("Task saved successfully.");
  } else {
    console.log("Task discarded.");
  }
  process.exit();
});