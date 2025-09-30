import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/submit">
      <label>Name: </label>
      <input type="text" name="name" required />
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", async (req, res) => {
  const { name } = req.body;

  try {
    const response = await axios.post("http://backend:5000/process", { name });
    res.send(`<h1>Response from Flask: ${response.data.message}</h1>`);
  } catch (error) {
    res.status(500).send("Error connecting to backend");
  }
});

app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));
