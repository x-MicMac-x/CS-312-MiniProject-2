const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => {
  res.render("index"); // form page
});

app.post("/joke", async (req, res) => {
  const userName = req.body.name || "Friend";
  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?type=single");
    let joke = response.data.joke;

    // Personalize the joke taking the userName and inputting it in here
    joke = `${joke} (${userName}, that one’s for you!)`;
    res.render("joke", { joke });
     } 

  catch (error) {
    res.render("joke", { joke: "Oops! Couldn't fetch a joke. Try again." });
     }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
