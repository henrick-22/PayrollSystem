require("dotenv").config();
require("module-alias/register");

const express = require("express");
const cors = require("cors");

const { extractIp } = require('@shared/middleware/ipMiddleware');


const routes = require("./routes");

const app = express();

app.use(extractIp);
app.use(cors());
app.use(express.json());

app.use("/api", routes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});