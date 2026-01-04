import jwt from "jsonwebtoken";

const isAuthenticate = async (req, res, next) => {
    try {
        let token = req.cookies?.token;
        if (!token && req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }
        if (!token) {
            return res.status(401).json({
                message: "User not authenticated",
                success: false,
            })
        }
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        // if (!decode) {
        //     return res.status(401).json({
        //         message: "Invalid token",
        //         success: false,
        //     })
        // }
        req.id = decode.userId;
        req.user = { id: decode.userId };
      
        res.cookie("token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
});
  next();

    } catch (error) {
        console.error("Auth middleware error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error (auth middleware)",
        });
    }
}

export default isAuthenticate;