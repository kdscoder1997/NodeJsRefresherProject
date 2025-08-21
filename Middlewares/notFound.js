const { error } = require("console")

const notFound = (req, res, next) => {
    const error = new Error("Not Found")
    error.statusCode = 404;
    error.message = "Page requested not found!"
    next(error)
}

module.exports = notFound