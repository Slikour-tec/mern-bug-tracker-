const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');
const Bug = require('../models/Bug');

// Use test DB
beforeAll(async () => {
  const url = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern-bug-tracker-test';
  await mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
});

// Clean DB between tests
beforeEach(async () => {
  await Bug.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

test('Create bug - validation error', async () => {
  const res = await request(app).post('/api/bugs').send({});
  expect(res.statusCode).toBe(400);
  expect(res.body.message).toBeDefined();
});

test('Create and get bug', async () => {
  const payload = { title: 'Sample bug', description: 'desc' };
  const createRes = await request(app).post('/api/bugs').send(payload);
  expect(createRes.statusCode).toBe(201);
  expect(createRes.body.title).toBe('Sample bug');

  const listRes = await request(app).get('/api/bugs');
  expect(Array.isArray(listRes.body)).toBe(true);
  expect(listRes.body.length).toBe(1);
});

test('Update bug (intentional bug: update returns old doc)', async () => {
  const bug = await Bug.create({ title: 'Old title' });
  const res = await request(app).put(`/api/bugs/${bug._id}`).send({ title: 'New title', status: 'in-progress' });
  // Because updateBug intentionally returns old doc, expect title still 'Old title' — this test documents the bug.
  expect(res.statusCode).toBe(200);
  expect(res.body.title).toBe('Old title');
});

test('Delete bug', async () => {
  const bug = await Bug.create({ title: 'To delete' });
  const res = await request(app).delete(`/api/bugs/${bug._id}`);
  expect(res.statusCode).toBe(200);
  expect(res.body.message).toBe('Deleted');
});
