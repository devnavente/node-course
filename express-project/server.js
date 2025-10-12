const express = require('express');
// Routes
const friendsRouter = require('./routes/friends.router');
const messagesRouter = require('./routes/messages.router');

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
app.use('/messages', messagesRouter);

app.listen(PORT, () => console.log(`Server running at PORT: ${PORT}`));
