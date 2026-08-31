let tasksLogged = 3;

setTimeout(() => {
  console.log("Reminder: review your tasks");
}, 5000);

const intervalId = setInterval(() => {
  console.log(`Tasks logged so far: ${tasksLogged}`);
}, 3000);

setTimeout(() => {
  clearInterval(intervalId);
  console.log("Stopped tracking task count.");
}, 15000);