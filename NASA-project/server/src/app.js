const express = require('express');
const cors = require('cors');
const path = require('path');
const morgan = require('morgan');
// Routes
const api = require('./routes/api');

const app = express();

const publicPath = path.join(__dirname, '..', 'public');

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(morgan('combined'));

app.use(express.json());
app.use(express.static(publicPath));

app.use('/v1', api);

app.get('/{*any}', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

module.exports = app;
