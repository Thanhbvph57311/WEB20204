import jwt from "jsonwebtoken";

/**
 * Middleware xác thực và phân quyền
 * @param {Array} allowedRoles - Danh sách vai trò được phép truy cập (mặc định: ["user", "admin"])
 */
export const authorize = (allowedRoles = ["user", "admin"]) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ message: "Thiếu token xác thực!" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, "SECRET_KEY");

      req.user = decoded;
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({
          message: "Bạn không có quyền truy cập tài nguyên này!",
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        message: "Token không hợp lệ hoặc đã hết hạn!",
        error: error.message,
      });
    }
  };
};
