const express = require('express');
const cors = require('cors');
const path = require('path');
// Routes
const planetsRouter = require('./routes/planets/planets.router');

const app = express();

const publicPath = path.join(__dirname, '..', 'public');

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(express.static(publicPath));

app.use(planetsRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

module.exports = app;
