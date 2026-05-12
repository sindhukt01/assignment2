const jwt = require("jsonwebtoken");
const authMiddleware = (req, res, next) => {

    try {

        // Get token from header
        const token = req.header("Authorization");

        // Check if token exists
        if (!token) {

            return res.status(401).json({
                message: "No token, authorization denied"
            });
        }

        // Remove Bearer from token
        const actualToken = token.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        // Store user data in request
        req.user = decoded;

        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid token"
        });
    }
};

module.exports = authMiddleware;









