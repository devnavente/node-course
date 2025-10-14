const { isMainThread, workerData, Worker } = require('worker_threads');

if (isMainThread) {
  console.log(`Main Thread - process ID: ${process.pid}`);
  new Worker(__filename, {
    workerData: [7, 6, 5, 3],
  });
  new Worker(__filename, {
    workerData: [1, 2, 5, 3],
  });
} else {
  console.log(`Worker - process ID: ${process.pid}`);
  console.log(`Sorted data: ${workerData.sort()}`);
}
