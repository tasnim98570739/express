// Import Express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to check if it's working hours
function checkWorkingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hour = now.getHours();
    
    // Monday to Friday are days 1-5, hours 9-17 (9AM to 5PM)
    const isWorkingDay = day >= 1 && day <= 5; // Monday=1, Friday=5
    const isWorkingHour = hour >= 9 && hour < 17; // 9AM to 5PM
     if (isWorkingDay && isWorkingHour) {
        next(); // Continue to the page
    } else {
        // Show closed page
        res.sendFile(__dirname + '/views/closed.html');
    }
}

// Serve static files (CSS)
app.use(express.static('public'));

// Apply the middleware to all routes
app.use(checkWorkingHours);

// Home page route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/home.html');
    });

// Services page route
app.get('/services', (req, res) => {
    res.sendFile(__dirname + '/views/services.html');
});

// Contact page route
app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/views/contact.html');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Try accessing it outside 9AM-5PM Mon-Fri to see the closed message!');
});
