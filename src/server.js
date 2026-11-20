// Demo payment API. Old dependency versions are pinned on purpose so VulnPilot finds them.
const express = require("express");
const jwt = require("jsonwebtoken");
const _ = require("lodash");
const got = require("got");

const app = express();
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "demo-only";

app.post("/payments", async (req, res) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  const user = jwt.verify(token, SECRET);
  const payment = _.merge({}, req.body, { userId: user.sub });
  const quote = await got(`https://fx.example.com/rates/${payment.currency}`).json();
  res.json({ ...payment, rate: quote.rate });
});

app.listen(process.env.PORT || 3000);
