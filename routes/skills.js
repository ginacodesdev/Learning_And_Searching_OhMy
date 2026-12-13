// PURPOSE: Handles requests for our 10 developer skills and updates their practice progress.

// 1. Import Express Router and load the skills.json file.
const express = require('express');
const router = express.Router();
const skills = require('../data/skills.json'); // ../data/ because we are going from the 'routes' folder back one level, then into 'data'

// 2. GET /api/skills
router.get('/', (req, res) => {
    // Get the category from the frontend's request
    const category = req.query.category;

    // If no category was requested, return all skills
    if (!category) {
        return res.status(200).json(skills);
    }

    // Check whether the category is valid
    if (category !== 'soft' && category !== 'technical') {
        return res.status(400).json({ error: 'Invalid category' });
    }

    // Filter skills by the requested category
    const filteredSkills = skills.filter(skill => skill.category === category);

    // Send the filtered skills
    res.status(200).json(filteredSkills);
});

// 3. PATCH /api/skills/:id/practice
router.patch('/:id/practice', (req, res) => {

    // Get the skill ID from the URL
    const skillId = Number(req.params.id);

    // Find the skill that matches that ID
    const skill = skills.find(skill => skill.id === skillId);

    // If the skill doesn't exist, return a 404 error
    if (!skill) {
        return res.status(404).json({ error: 'Skill not found' });
    }

    // Change the practiced status
    skill.practiced = !skill.practiced;

    // Send the updated skill back to the frontend
    res.status(200).json(skill);

});

// 4. Export router so server.js can use it
module.exports = router;