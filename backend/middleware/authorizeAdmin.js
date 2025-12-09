/**
 * Middleware to authorize admin users
 * @param {*} req Request object
 * @param {*} res Response object
 * @param {*} next Next middleware function
 * @returns Calls next() if admin, else sends 403 response
 */
export default function authorizeAdmin(req, res, next) {
  try {
    const user = req.user;
    const { role } = user;
    if (role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admins only" });
    }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}
