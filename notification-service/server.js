const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let notifications = [];
let id = 1;


app.get("/notifications", (req, res) => {
  res.json(notifications);
});


app.post("/notifications", (req, res) => {
  const { message } = req.body;

  const notification = {
    id: id++,
    message
  };

  notifications.push(notification);

  res.status(201).json(notification);
});

app.listen(3003, () => {
  console.log("Notification Service running on port 3003");
});
