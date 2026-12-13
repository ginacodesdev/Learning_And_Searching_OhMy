// PURPOSE: The main connection point for backend that brings together Express, API, and middleware.
// PSEUDOCODE:
// 1. Import Express, our route files, and errorHandler.

// Import express
// const express = require('express);

// Create application
// const app = express(); // express() calls the Express application

// and errorHandler.

// 2. Set PORT = process.env.PORT || 3000 (so it works locally and on Render).

// 3. Use express.json() to read incoming JSON data from forms and buttons.

// 4. Use express.static('public') to serve our HTML, CSS, and JS files.

// 5. Connect API routes: /api/skills, /api/jobs, and /api/portfolio.

// 6. Attach 404 and global 500 error-handling middleware at the bottom.

// 7. Start listening on PORT and log a confirmation message.
