const Property = require("../models/Property");

// Create Property
exports.createProperty = async(req,res)=>{
    try{
        const property = await Property.create({
            ...req.body,
            owner:req.user.id
        });
        res.status(201).json(property);
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }

};
// Get all properties

exports.getProperties = async(req,res)=>{
    try{
        const properties = await Property.find()
        .populate("owner","name email");
        res.json(properties);
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }

};
// Get one property
exports.getPropertyById = async(req,res)=>{
    try{
        const property =
        await Property.findById(req.params.id);
        if(!property){

            return res.status(404).json({
                message:"Property not found"
            });

        }
        res.json(property);
    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }


};
// Update

exports.updateProperty = async(req,res)=>{
    try{
        const property =
        await Property.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );
        res.json(property);
    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
// Delete

exports.deleteProperty = async(req,res)=>{
    try{
        await Property.findByIdAndDelete(req.params.id);
        res.json({
            message:"Property deleted"
        });
    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};