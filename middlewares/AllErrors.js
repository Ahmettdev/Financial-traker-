export const logger = (req , res , next) =>{
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
}

export const NotFound = (req, res, next) =>{
    const error = new Error(`Not Found - ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
}

export const ErrorHandler = ( err, req , res , next) =>{
    const status = err.statusCode || 500;
    res.status(status).json({
        success: false ,
        message : err.message ||"Server Error ",
        status: status
    })
}