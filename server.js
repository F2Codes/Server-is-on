// server.js
// Full-stack online data server

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // serve static files

// Variable to store data
let onlineData = "No data submitted yet 😅";

// API to get current data
app.get('/api/data', (req, res) => {
    res.json({ data: onlineData });
});

// API to update data
app.post('/api/data', (req, res) => {
    const { data } = req.body;
    if (data) {
        onlineData = data;
        console.log(`Data updated: ${data}`);
        res.json({ status: "OK", message: "Data updated!" });
    } else {
        res.json({ status: "Error", message: "No data provided." });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
