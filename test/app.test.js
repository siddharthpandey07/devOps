'use strict';

const request = require('supertest');
const app = require('../src/index');

describe('API', () => {
	test('GET /health returns ok', async () => {
		const res = await request(app).get('/health');
		expect(res.status).toBe(200);
		expect(res.body).toEqual({ status: 'ok' });
	});

	test('GET /api/hello returns default greeting', async () => {
		const res = await request(app).get('/api/hello');
		expect(res.status).toBe(200);
		expect(res.body).toEqual({ message: 'Hello, world!' });
	});

	test('GET /api/hello returns personalized greeting', async () => {
		const res = await request(app).get('/api/hello').query({ name: 'Alice' });
		expect(res.status).toBe(200);
		expect(res.body).toEqual({ message: 'Hello, Alice!' });
	});
});
