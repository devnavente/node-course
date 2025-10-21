const mongoose = require('mongoose');

const MONGO_USER = process.env.MONGO_USER || 'root';
const MONGO_PASSWORD = process.env.MONGO_PASSWORD;

const MONGO_URL =
  process.env.MONGO_URL ||
  `mongodb+srv://${MONGO_USER}:${MONGO_PASSWORD}@nasa-project.cl9gnfr.mongodb.net/?retryWrites=true&w=majority&appName=NASA-project`;

// Event Listeners
mongoose.connection.once('open', () => {
  console.log('MongoDB connection ready');
});

mongoose.connection.on('error', (error) => {
  console.error(error);
});

async function mongodbConnect() {
  await mongoose.connect(MONGO_URL);
}

async function mongodbDisconnect() {
  await mongoose.disconnect();
}

module.exports = {
  mongodbConnect,
  mongodbDisconnect,
};
