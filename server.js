// PURPOSE: This is the main file that starts our backend server.

// PSEUDOCODE:

// 1. Bring in Express and our other backend files.
const express = require('express');

// 2. Create our Express app.
const app = express();

// 3. Choose a port number (3000 for local development).
const PORT = process.env.PORT || 3000;

// 4. Tell Express how to read JSON data sent by the frontend.
app.use(express.json());

// app.use tells Express to use a particular feauture 
// express.json() allows Express to understand incoming JSON data from frontend so it can work with it

// 5. Tell Express where to find our frontend files (HTML, CSS, and JavaScript).
// Allow Express to serve our frontend files
app.use(express.static('public'));

// 6. Connect our three API routes:
//    - Skills
//    - Jobs
//    - Portfolio

// Import API route files
const skillsRoutes = require('./routes/skills');
const jobsRoutes = require('./routes/jobs');
const portfolioRoutes = require('./routes/portfolio');

// require() brings the code from these files into this file so we can connect them to our application

// Connect our API routes
app.use('/api/skills', skillsRoutes);
app.use('/app/jobs', jobsRoutes);
app.use('/app/portfolio', portfolioRoutes);


// 7. Add error handlers:
//    - Show a 404 error if a route doesn't exist.
//    - Show a 500 error if something goes wrong.

// 8. Start the server and display a message saying it's running.
