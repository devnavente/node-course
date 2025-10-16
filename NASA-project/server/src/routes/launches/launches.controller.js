const {
  getAllLaunches,
  scheduleNewLaunch,
  abortLaunchById,
  findLaunchById,
} = require('../../models/launches.model');

const { getPagination } = require('../../services/query');

async function httpGetAllLaunches(req, res) {
  const { skip, limit } = getPagination(req.query);
  const launches = await getAllLaunches(skip, limit);

  return res.status(200).json(launches);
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

async function httpAbortLaunch(req, res) {
  const id = Number(req.params.id);

  const existsLaunch = await findLaunchById(id);
  if (!existsLaunch) {
    return res.status(404).json({
      errorMessage: 'Launch not found',
    });
  }

  const aborted = await abortLaunchById(id);
  if (!aborted) {
    return res.status(404).json({
      errorMessage: 'Error while aborting launch',
    });
  }

  return res.status(200).json({ ok: true });
}

module.exports = {
  httpGetAllLaunches,
  httpAddNewLaunch,
  httpAbortLaunch,
};
