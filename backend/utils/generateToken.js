import jwt from "jsonwebtoken";

/**
 * Generates a JWT token with the given payload and secret key.
 * @param {*} payload Payload to include in the JWT
 * @param {*} secretKey Secret key to sign the JWT
 * @param {*} options Optional JWT sign options
 * @returns {string} Generated JWT token
 */
export default function generateToken(payload, secretKey, options = {}) {
  const token = jwt.sign(payload, secretKey, {
    algorithm: "HS256",
    expiresIn: "1h",
    ...options,
  });
  return token;
}
