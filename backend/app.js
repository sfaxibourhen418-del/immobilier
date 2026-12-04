const express = require("express");
const app = express();
app.use(express.json());
//routes
app.use("/api/users",require("./routes/userRoutes"));
app.use("/api/properties",require("./routes/propertyRoutes"));
app.use("/api/reservations", require("./routes/reservationRoutes"));
app.use("/api/payments",require("./routes/paymentRoutes"));
module.exports = app;