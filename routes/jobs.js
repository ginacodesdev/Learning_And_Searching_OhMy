// ENDPOINT: GET /api/jobs
// PURPOSE: Fetches live entry-level developer job openings from an external API.
// PSEUDOCODE:
// 1. Import Express Router.
// 2. Read search keyword from req.query.search (e.g., ?search=junior developer).
// 3. Input Validation:
//    - Check that search exists and is at least 2 characters long.
//    - If missing or too short, return status 400 with { error: "Enter at least 2 characters" }.
// 4. Inside a try/catch block, call a free public Jobs API (e.g., Remotive API) using fetch().
// 5. If the external API fails, throw an error so catch(err) sends it to next(err).
// 6. Format the top matching job results (title, company, location, apply URL) and return JSON.
