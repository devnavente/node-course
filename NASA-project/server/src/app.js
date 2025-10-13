const express = require('express');
const cors = require('cors');
const path = require('path');
const morgan = require('morgan');
// Routes
const planetsRouter = require('./routes/planets/planets.router');
const launchesRouter = require('./routes/launches/launches.router');

const app = express();

const publicPath = path.join(__dirname, '..', 'public');

app.use(cors({ origin: 'http://localhost:3000' }));
//app.use(morgan('combined'));

app.use(express.json());
app.use(express.static(publicPath));

app.use(planetsRouter);
app.use(launchesRouter);

app.get('/{*any}', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

module.exports = app;
