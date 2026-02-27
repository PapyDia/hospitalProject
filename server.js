import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import adminRoutes from "./routes/admin-routes.js";
import patientRoutes from "./routes/patient-routes.js";
import medecinRoutes from "./routes/medecin-routes.js";
import infirmierRoutes from "./routes/infirmier-routes.js";
import chambreRoutes from "./routes/chambre-routes.js";
import planningRoutes from "./routes/planning-routes.js";
import rendezVousRoutes from "./routes/rendez-vous-routes.js";
import dossierMedicalRoutes from "./routes/dossier-medical-routes.js";
import factureRoutes from "./routes/facture-routes.js";
import authRoutes from "./routes/auth.js";

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World! This is a simple Node.js application.");
});

app.use("/", adminRoutes);
app.use("/", patientRoutes);
app.use("/", medecinRoutes);
app.use("/", infirmierRoutes);
app.use("/", chambreRoutes);
app.use("/", planningRoutes);
app.use("/", rendezVousRoutes);
app.use("/", dossierMedicalRoutes);
app.use("/", factureRoutes);
app.use("/", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
