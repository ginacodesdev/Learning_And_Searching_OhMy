// PURPOSE: Handles requests for our 10 developer skills
// and updates their practice progress.

// 1. Import Express Router and load the skills.json file.

// 2. GET /api/skills
//    - Get the list of skills from skills.json.
//    - Check if the user wants to see a specific category.
//    - If the category is "soft" or "technical", show only those skills.
//    - If the category is invalid, return an error (400).
//    - If no category is selected, return all 10 skills.

// 3. PATCH /api/skills/:id/practice
//    - Find the skill using its ID.
//    - If the skill doesn't exist, return an error (404).
//    - Change its practiced status (true or false).
//    - Save the updated information.
//    - Send the updated skill back to the frontend.

