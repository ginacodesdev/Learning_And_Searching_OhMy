// ENDPOINTS: GET /api/skills | PATCH /api/skills/:id/practice
// PURPOSE: Serves our Top 10 Soft & Technical Skills and saves "Mark as Practiced" progress.
// PSEUDOCODE:
// 1. Import Express Router and load data/skills.json.
// 2. GET /api/skills:
//    - Read optional query parameter: req.query.category (e.g., ?category=soft).
//    - Input Validation: If category is provided, verify it is "soft" or "technical" (400 if invalid).
//    - Filter the skills list if requested, otherwise return all 10 skills with status 200.
// 3. PATCH /api/skills/:id/practice:
//    - Find the matching skill by req.params.id (return 404 if skill ID doesn't exist).
//    - Toggle or update its "practiced" status (true/false) and save the update.
//    - Return status 200 with the updated skill object so the UI stays in sync.
