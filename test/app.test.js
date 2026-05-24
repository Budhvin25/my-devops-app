const request = require('supertest');
const app = require('../app');

describe('Todo API', () => {
  it('GET / should return running message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Todo API is running!');
  });

  it('GET /todos should return an array', async () => {
    const res = await request(app).get('/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /todos should create a todo', async () => {
    const res = await request(app).post('/todos').send({ text: 'Buy milk' });
    expect(res.statusCode).toBe(201);
    expect(res.body.text).toBe('Buy milk');
  });
});
