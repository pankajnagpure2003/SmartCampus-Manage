import jwt from "jsonwebtoken";

// ✅ Token verify karega aur req.user set karega
export const protect = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.user = decoded; // { id, role } payload se aayega
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// ✅ Faculty ke liye role check
export const verifyFaculty = (req, res, next) => {
  if (req.user && req.user.role === "Faculty") {
    next();
  } else {
    return res.status(403).json({ msg: "Access denied. Faculty only." });
  }
};

// ✅ Student ke liye role check
export const verifyStudent = (req, res, next) => {
  if (req.user && req.user.role === "Student") {
    next();
  } else {
    return res.status(403).json({ msg: "Access denied. Student only." });
  }
};
