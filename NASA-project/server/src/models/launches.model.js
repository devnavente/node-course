const launches = new Map();

let latestFlightNumber = 100;

const launch = {
  flightNumber: latestFlightNumber,
  mission: 'Kepler Exploration',
  rocket: 'Explorer IS1',
  launchDate: new Date('December 27, 2030'),
  destination: 'Kepler-442 b',
  customers: ['NASA', 'ZTM'],
  upcoming: true,
  success: true,
};

launches.set(launch.flightNumber, launch);

function getAllLaunches() {
  return Array.from(launches.values());
}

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

module.exports = {
  getAllLaunches,
  addNewLaunch,
};
