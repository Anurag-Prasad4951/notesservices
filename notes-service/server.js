const express = require("express");
const app = express();

app.use(express.json());

let notes = [
  {
    id: 1,
    title: "First Note",
    content: "Docker and microservices"
  }
];


app.get("/notes", (req, res) => {
  res.json(notes);
});


app.post("/notes", (req, res) => {

  const newNote = {
    id: notes.length + 1,
    title: req.body.title,
    content: req.body.content
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

app.listen(3002, () => {
  console.log("Notes Service running on port 3002");
});
