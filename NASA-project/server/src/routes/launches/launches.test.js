const request = require('supertest');
const app = require('../../app');
const { mongodbConnect, mongodbDisconnect } = require('../../services/mongodb');

describe('Testing Launches API', () => {
  beforeAll(async () => {
    await mongodbConnect();
  });

  afterAll(async () => {
    await mongodbDisconnect();
  });

  describe('Test GET /launches', () => {
    test('It should respond with 200 success', async () => {
      const response = await request(app)
        .get('/v1/launches')
        .expect('Content-Type', /json/)
        .expect(200); // SuperTest
      //expect(response.statusCode).toBe(200); JEST
    });
  });

  describe('Test POST /launches', () => {
    const launchDataComplete = {
      mission: 'Kepler Exploration',
      rocket: 'Explorer IS1',
      launchDate: 'December 27, 2030',
      target: 'Kepler-442 b',
    };

    const launchDataWithoutDate = {
      mission: 'Kepler Exploration',
      rocket: 'Explorer IS1',
      target: 'Kepler-442 b',
    };

    const launchDataInvalidDate = {
      mission: 'Kepler Exploration',
      rocket: 'Explorer IS1',
      launchDate: 'invalid date',
      target: 'Kepler-442 b',
    };

    test('It should respond with 201 success', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(launchDataComplete)
        .expect('Content-Type', /json/)
        .expect(201);

      const requestDate = new Date(launchDataComplete.launchDate).valueOf();
      const responseDate = new Date(response.body.launchDate).valueOf();

      expect(requestDate).toBe(responseDate);
      expect(response.body).toMatchObject(launchDataWithoutDate);
    });

    test('It should catch missing required properties', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(launchDataWithoutDate)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toStrictEqual({
        errorMessage: 'Missing required property',
      });
    });

    test('It should catch invalid date', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(launchDataInvalidDate)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toStrictEqual({
        errorMessage: 'Invalid launch date',
      });
    });
  });
});
