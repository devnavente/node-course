const express = require('express');
const path = require('path');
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

const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

app.use(express.json());

app.use('/friends', friendsRouter);
app.use('/messages', messagesRouter);

app.listen(PORT, () => console.log(`Server running at PORT: ${PORT}`));
