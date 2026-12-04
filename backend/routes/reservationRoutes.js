const express = require("express");
const router = express.Router();

const {
    createReservation,
    getReservations,
    cancelReservation
} = require("../controllers/reservationController");

const auth = require("../middleware/auth");

router.post("/", auth, createReservation);

router.get("/", auth, getReservations);

router.put("/:id/cancel", auth, cancelReservation);

module.exports = router;