const Reservation = require("../models/Reservation");

// Create reservation
exports.createReservation = async(req,res)=>{
    try{

        const { property, startDate, endDate } = req.body;
        // Check if property is already reserved
        const existingReservation = await Reservation.findOne({
            property,
            status: { $ne: "cancelled" },
            startDate: { $lte: new Date(endDate) },
            endDate: { $gte: new Date(startDate) }
        });

        if(existingReservation){
            return res.status(400).json({
                message:"Property already reserved in this period"
            });
        }
        const reservation = await Reservation.create({
            ...req.body,
            customer:req.user.id
        });

        res.status(201).json(reservation);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// Get reservations
exports.getReservations = async(req,res)=>{
    try{
        const reservations =
        await Reservation.find({
            customer:req.user.id,
            status: { $ne: "cancelled" }
        })
        .populate("property");

        res.json(reservations);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};


// Cancel reservation

exports.cancelReservation = async(req,res)=>{
    try{
        const reservation =
        await Reservation.findByIdAndUpdate(
            req.params.id,
            {
                status:"cancelled"
            },
            {
                new:true
            }
        );
        res.json(reservation);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};