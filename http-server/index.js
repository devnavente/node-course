import http from 'http';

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

const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    // return No Content and cache it for a day
    res.writeHead(204, {
      'Cache-Control': 'public, max-age=86400',
    });
    res.end();
    return;
  }

  const [, items, itemID] = req.url.split('/');

  if (req.method === 'POST' && items === 'friends') {
    req.on('data', (data) => {
      const friend = data.toString();
      console.log('Request:', friend);
      friends.push(JSON.parse(friend));
    });
    req.pipe(res);
  } else if (req.method === 'GET' && items === 'friends') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');

    if (itemID) {
      const friendIndex = Number(items[2]);
      res.end(JSON.stringify(friends[friendIndex]));
    } else {
      res.end(JSON.stringify(friends));
    }
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(PORT, () => console.log(`Server running at port ${PORT}`));
