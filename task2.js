const express = require('express');
const fs = require('fs');
const app = express();
const port = 3001;
const loggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] ${req.method} ${req.url}\n`;
    console.log(log);
    fs.appendFile('requests.log', log, (err) => {
        if (err) {
            console.log("Error writing log file");
        }
    });
    next();
};
app.use(loggerMiddleware);
app.get('/', (req, res) => {
    res.send('Hello World');
});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
