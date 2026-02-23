import Medecin from "../models/medecin.js";
import Infirmier from "../models/infirmier.js";
import Admin from "../models/admin.js";
import { createToken } from "./auth.js";

const loggedIn = async (req, res) => {
  const { email } = req.body;
  try {
    let user =
      (await Admin.findOne({ email })) ||
      (await Medecin.findOne({ email })) ||
      (await Infirmier.findOne({ email }));

    if (!user) {
      return res.status(404).json({ message: "User not found !" });
    }

    const token = createToken(user)
    return res.status(200).json({ message: "User connected !", token: token });
  } catch (error) {
    res.status(500).json({ message: "Internal error server from login !" });
  }
};

export default loggedIn;
