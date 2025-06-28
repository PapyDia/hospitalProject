import app from "./app.js";
import routerUsers from "./routes/users.js";

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World! This is a simple Node.js application.");
});


app.use("/",routerUsers);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
