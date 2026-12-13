// PURPOSE: Safety net to catch unknown URLs (404) and server crashes (500).
// PSEUDOCODE:
// 1. notFoundHandler(req, res, next):
//    - Triggered when a user visits an API route that does not exist.
//    - Return status 404 with a friendly JSON message: { error: "Route not found" }.
// 2. globalErrorHandler(err, req, res, next):
//    - Triggered whenever any route calls next(err) after a try/catch failure.
//    - Log the error details on the server console for debugging.
//    - Return status 500 (or custom error status) with clean JSON: { error: "..." }.
