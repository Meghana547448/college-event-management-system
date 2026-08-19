const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    try {

        console.log("========== AUTH ==========");
        console.log("Authorization Header:", req.headers.authorization);

        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                message: "Access Denied. No Token Provided."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded Token:", decoded);

        req.user = decoded;

        next();

    } catch (error) {

        console.log("JWT Error:", error.message);

        return res.status(401).json({
            message: "Invalid Token"
        });

    }
};

module.exports = verifyToken;