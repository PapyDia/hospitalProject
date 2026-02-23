import jsonwebtoken from "jsonwebtoken";

const jwt = jsonwebtoken;
const tokenTest = "TOKEN_TOKEN";

export const createToken = (user) => {
  if (user) {
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, tokenTest, {
      expiresIn: "1h",
    });
    console.log("Voici le token créer: " + token);

    return token;
  }
};

export const verifyTokenValidity = function (req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token manquant ou mal formé" });
  }
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, tokenTest);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
};
