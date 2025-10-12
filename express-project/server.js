const express = require('express');

const app = express();

const PORT = 3000;

const friends = [
  {
    id: 0,
    name: 'John',
  },
  {
    id: 1,
    name: 'Jane',
  },
];

app.use((req, res, next) => {
  const start = Date.now();

  next();

  const delta = Date.now() - start;
  console.log(`${delta}ms`);
});

app.use(express.json());

app.post('/friends', (req, res) => {
  if (!req.body.name) {
    res.status(400).json({
      error: 'Missing friend name',
    });
    return;
  }
  const newFriend = {
    name: req.body.name,
    id: friends.length,
  };
  friends.push(newFriend);

  res.json(newFriend);
});

app.get('/', (req, res) => {
  res.send('Hellooo');
});

app.get('/friends', (req, res) => {
  //res.send('List of friends');
  res.json(friends);
});

app.get('/friends/:id', (req, res) => {
  const id = Number(req.params.id);
  const friend = friends[id];

  if (!friend) {
    res.status(404).json({
      error: 'Friend Not Found',
    });
  } else {
    res.json(friend);
  }
});

app.listen(PORT, () => console.log(`Server running at PORT: ${PORT}`));
