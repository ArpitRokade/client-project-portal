function checkAdmin(req, res, next) {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ message: "Admin only, you cannot delete" });
  }
  next();
}

module.exports = checkAdmin;