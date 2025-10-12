const model = require('../models/friends.model');

function getFriends(req, res) {
  res.json(model);
}

function getFriend(req, res) {
  const id = Number(req.params.id);
  const friend = model[id];

  if (!friend) {
    res.status(404).json({
      error: 'Friend Not Found',
    });
  } else {
    res.json(friend);
  }
}

function postFriend(req, res) {
  if (!req.body.name) {
    res.status(400).json({
      error: 'Missing friend name',
    });
    return;
  }
  const newFriend = {
    name: req.body.name,
    id: model.length,
  };
  model.push(newFriend);

  res.json(newFriend);
}

module.exports = {
  getFriends,
  getFriend,
  postFriend,
};
