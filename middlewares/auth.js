import Admin from "../models/admin.js";
import Medecin from "../models/medecin.js";
import Infirmier from "../models/infirmier.js";
import jsonwebtoken from "jsonwebtoken";

const jwt = jsonwebtoken;

export const createToken = (req, res) => {
  const user = req.body;

  Admin.findOne({ email: user.email })
    .then((user) => {
      if (user) {
        const token = jwt.sign(
          { id: user._id, email: user.email },
          "TOKEN_TOKEN",
          { expiresIn: "1h" }
        );
        return res.status(200).json({
          message: "Token créé avec succès",
          token: token,
        });
      } else {
        Medecin.findOne({ email: user.email }).then((user) => {
          if (user) {
            const token = jwt.sign(
              { id: user._id, email: user.email },
              "TOKEN_TOKEN",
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
                "TOKEN_TOKEN",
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
