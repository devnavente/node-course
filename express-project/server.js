const express = require('express');
// Routes
const friendsRouter = require('./routes/friends.router');

const messagesController = require('./controllers/messages.controller');

const app = express();

const PORT = 3000;

app.use((req, res, next) => {
  const start = Date.now();

  next();

  const delta = Date.now() - start;
  console.log(`${delta}ms`);
});

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hellooo');
});

app.use('/friends', friendsRouter);

// Messages
app.get('/messages', messagesController.getMessages);
app.post('/messages', messagesController.postMessage);

app.listen(PORT, () => console.log(`Server running at PORT: ${PORT}`));
