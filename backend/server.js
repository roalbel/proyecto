const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: "../.env" });

const app = express();

app.use(cors());
app.use(express.json());

console.log("URI:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Conectado a MongoDB"))
    .catch(err => console.log(err));

const librosRoutes = require("./routes/libros");
app.use("/api/libros", librosRoutes);

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});