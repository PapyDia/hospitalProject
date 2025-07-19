import Admin from "../models/admin.js";
import Medecin from "../models/medecin.js";
import Infirmier from "../models/infirmier.js";
import jsonwebtoken from "jsonwebtoken";

const jwt = jsonwebtoken;
const tokenTest = "TOKEN_TOKEN";

export const createToken = (req, res) => {
  const user = req.body;

  Admin.findOne({ email: user.email })
    .then((user) => {
      if (user) {
        const token = jwt.sign({ id: user._id, email: user.email }, tokenTest, {
          expiresIn: "1h",
        });
        return res.status(200).json({
          message: "Token créé avec succès",
          token: token,
        });
      } else {
        Medecin.findOne({ email: user.email }).then((user) => {
          if (user) {
            const token = jwt.sign(
              { id: user._id, email: user.email },
              tokenTest,
              { expiresIn: "1h" }
            );
            return res.status(200).json({
              message: "Token créé avec succès",
              token: token,
            });
          } else {
            Infirmier.findOne({ email: user.email }).then((user) => {
              const token = jwt.sign(
                { id: user._id, email: user.email },
                tokenTest,
                { expiresIn: "1h" }
              );
              return res.status(200).json({
                message: "Token créé avec succès",
                token: token,
              });
            });
          }
        });
      }
    })
    .catch((err) => {
      return res
        .status(500)
        .json({ error: "Internal server error: " + err.message });
    });
};

export const verifyTokenValidity = function (req, res) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token manquant ou mal formé" });
  }
  const token = authHeader.split(" ")[1];

  jwt.verify(token, tokenTest, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token invalide ou expiré" });
    }
    return res.status(200).json({ message: "Token valide", user: decoded });
  });
};
