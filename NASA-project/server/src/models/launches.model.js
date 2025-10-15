const launches = require('./launches.mongodb');
const planets = require('./planets.mongodb');

let latestFlightNumber = 100;

const launch = {
  flightNumber: latestFlightNumber,
  mission: 'Kepler Exploration',
  rocket: 'Explorer IS1',
  launchDate: new Date('December 27, 2030'),
  target: 'Kepler-442 b',
  customers: ['NASA', 'ZTM'],
  upcoming: true,
  success: true,
};

saveLaunch(launch);

function existsLaunchById(id) {
  return launches.has(id);
}

async function getAllLaunches() {
  return await launches.find(
    {},
    {
      _id: 0,
      __v: 0,
    },
  );
}

async function saveLaunch(launch) {
  const planet = await planets.findOne({ keplerName: launch.target });

  if (!planet) {
    throw new Error('Target does not match a known planet');
  }

  await launches.updateOne(
    {
      flightNumber: launch.flightNumber,
    },
    launch,
    { upsert: true },
  );
}
/*
function addNewLaunch(launch) {
  const flightNumber = ++latestFlightNumber;
  launches.set(
    flightNumber,
    Object.assign(launch, {
      flightNumber,
      success: true,
      upcoming: true,
      customers: ['NASA', 'ZTM'],
    }),
  );
}
*/
function abortLaunchById(id) {
  const launch = launches.get(id);
  launch.upcoming = false;
  launch.success = false;

  return launch;
}

module.exports = {
  existsLaunchById,
  getAllLaunches,
  saveLaunch,
  abortLaunchById,
};
