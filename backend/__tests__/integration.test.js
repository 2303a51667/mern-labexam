const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

describe('User Integration Tests', () => {
  beforeAll(async () => {
    await mongoose.disconnect().catch(() => {}); // Close any existing connection
    mongod = await MongoMemoryServer.create({ 
      instance: {
        port: 0,
        dbName: 'test'
      },
      binary: {
        version: '8.0.0' // Stable version
      }
    });
    const uri = mongod.getUri();
    await mongoose.connect(uri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongod.stop();
  });

  afterEach(async () => {
    await mongoose.connection.db.dropDatabase();
  });

  it('should create a new user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({
        name: 'John Doe',
        email: 'john@example.com'
      });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('John Doe');
    expect(res.body.email).toBe('john@example.com');
  });

  it('should get all users', async () => {
    await request(app)
      .post('/api/users')
      .send({
        name: 'Jane Doe',
        email: 'jane@example.com'
      });

    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should delete a user', async () => {
    const createRes = await request(app)
      .post('/api/users')
      .send({
        name: 'To Delete',
        email: 'delete@example.com'
      });

    const userId = createRes.body._id;
    const res = await request(app).delete(`/api/users/${userId}`);
    expect(res.status).toBe(200);

    const getRes = await request(app).get('/api/users');
    const users = getRes.body;
    const deletedUser = users.find(u => u._id === userId);
    expect(deletedUser).toBeUndefined();
  });
});

