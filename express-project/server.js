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
