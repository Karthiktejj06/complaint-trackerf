const authMiddleware = (req, res, next) => {

  const isAdmin = true; 

  if (!isAdmin) {
    return res.status(403).json({ message: "Admin access required" });
  }

  console.log("Admin access granted");
  next();
};

export default authMiddleware;