import app from "./app.js";
import routerAdmin from "./routes/admin-routes.js";
import routerPatient from "./routes/patient-routes.js";

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World! This is a simple Node.js application.");
});

app.use("/", routerAdmin);
app.use("/", routerPatient);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
