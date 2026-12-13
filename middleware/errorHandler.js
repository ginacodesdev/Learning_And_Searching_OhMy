// PURPOSE: Safety net to catch unknown URLs (404) and server crashes (500).
// PSEUDOCODE:

// 1. notFoundHandler(req, res, next):
//    - Runs when a user visits a route that does not exist.
//    - Send a 404 status with a JSON message:
//      { error: "Route not found" }.

const notFoundHandler = (req, res, next) => {
    res.status(404).json({
        error: 'Route not found'
    });
};

// 2. globalErrorHandler(err, req, res, next):
//    - Runs when a route passes an error to next(err).
//    - Log the error in the server console to help with debugging.
//    - Send a 500 status (or the error's custom status) with a JSON message:
//      { error: "Something went wrong" }.

const globalErrorHandler = (err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        error: 'Something went wrong'
    });
};

// Export both error handlers
module.exports = {
    notFoundHandler,
    globalErrorHandler
};