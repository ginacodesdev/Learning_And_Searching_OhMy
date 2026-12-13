// PURPOSE: Safety net to catch unknown URLs (404) and server crashes (500).
// PSEUDOCODE:

// 1. notFoundHandler(req, res, next):
//    - Runs when a user visits a route that does not exist.
//    - Send a 404 status with a JSON message:
//      { error: "Route not found" }.

// 2. globalErrorHandler(err, req, res, next):
//    - Runs when a route passes an error to next(err).
//    - Log the error in the server console to help with debugging.
//    - Send a 500 status (or the error's custom status) with a JSON message:
//      { error: "Something went wrong" }.
