// ENDPOINT: POST /api/portfolio
// PURPOSE: Validates user form inputs and builds a formatted Work Summary & Portfolio.
// PSEUDOCODE:
// 1. Import Express Router.
// 2. Read submitted JSON fields from req.body (name, roleGoal, completedSkills, projectLink).
// 3. Input Validation:
//    - Ensure required fields (name and at least one skill) are not empty strings.
//    - If missing, return status 400 with { error: "Name and skills are required" }.
// 4. Clean/trim text inputs and assemble a structured work summary object with timestamp.
// 5. Return status 201 with the formatted summary JSON so the frontend can display/copy it.
