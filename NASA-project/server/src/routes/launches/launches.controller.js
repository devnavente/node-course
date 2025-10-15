const {
  getAllLaunches,
  scheduleNewLaunch,
  abortLaunchById,
  existsLaunchById,
} = require('../../models/launches.model');

async function httpGetAllLaunches(req, res) {
  return res.status(200).json(await getAllLaunches());
}

async function httpAddNewLaunch(req, res) {
  const launch = req.body;

  if (!launch.mission || !launch.rocket || !launch.target || !launch.launchDate) {
    return res.status(400).json({
      errorMessage: 'Missing required property',
    });
  }

  launch.launchDate = new Date(launch.launchDate);
  if (launch.launchDate.toString() === 'Invalid Date') {
    return res.status(400).json({
      errorMessage: 'Invalid launch date',
    });
  }

  try {
    await scheduleNewLaunch(launch);
    return res.status(201).json(launch);
  } catch (error) {
    return res.status(400).json({
      errorMessage: error.message ? error.message : 'Error saving launch',
    });
  }
}

function httpAbortLaunch(req, res) {
  const id = Number(req.params.id);

  if (!existsLaunchById(id)) {
    return res.status(404).json({
      errorMessage: 'Launch not found',
    });
  }

  const abortedLaunch = abortLaunchById(id);

  return res.status(200).json(abortedLaunch);
}

module.exports = {
  httpGetAllLaunches,
  httpAddNewLaunch,
  httpAbortLaunch,
};
