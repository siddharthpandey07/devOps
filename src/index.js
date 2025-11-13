'use strict';

const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

app.get('/api/hello', (req, res) => {
	const name = (req.query.name || 'world').toString();
	res.json({ message: `Hello, ${name}!` });
});

if (require.main === module) {
	app.listen(port, () => {
		console.log(`Server is running on http://localhost:${port}`);
	});
}

module.exports = app;
