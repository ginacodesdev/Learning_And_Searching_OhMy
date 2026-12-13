// Purpose: Frontend interactivity and fetch() calls to our Express API 

//1. Detect which page is currently loaded (Skills, Jobs, Portfolio, or Networking)
//2. Skills Page: Call GET /api/skills -> render cards -> listen for "Mark as Practiced" click -> send PATCH /api/skills/:id/practice and flip button to "Completed"
//3. Jobs Page: Listen for search form submit -> call GET /api/jobs?search=... -> render jobs or show error 
//4. Portfolio Page: Listen for form submit -> send POST /api/portfolio -> render summary or show error 
//5. Networking Page: Add click listeners to "Copy Template" buttons 