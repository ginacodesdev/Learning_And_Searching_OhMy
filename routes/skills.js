// PURPOSE: Handles requests for our 10 developer skills
// and updates their practice progress.

// 1. Import Express Router and load the skills.json file.
const express = require('express');
const router = express.Router();
const skills = require('../data/skills.json'); // ../data/ because we are going from the 'routes' folder back one level, then into 'data'

// 2. GET /api/skills
//    - Get the list of skills from skills.json.
router.get('/', (req, res) => { // req is the request coming from the frontend and res is the respond from the backend
    res.status(200).json(skills); // successful status code: 200
    

});
//    - Check if the user wants to see a specific category.
//    - If the category is "soft" or "technical", show only those skills.
//    - If the category is invalid, return an error (400).
//    - If no category is selected, return all 10 skills.

// 3. PATCH /api/skills/:id/practice
//    - Find the skill using its ID.
router.patch('/:id/practice', (req, res) => {

});
//    - If the skill doesn't exist, return an error (404).
//    - Change its practiced status (true or false).
//    - Save the updated information.
//    - Send the updated skill back to the frontend.

// 4. Export router so server.js can use it
module.exports = router;