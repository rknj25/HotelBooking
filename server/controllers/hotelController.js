import Hotel from "../models/Hotel.js";


// ADD HOTEL
export const addHotel = async (req, res) => {

    try {

        const hotel = await Hotel.create({
            ...req.body,
            owner: req.user._id,
        });

        return res.status(201).json({
            message: "Hotel Added",
            hotel,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};



// GET ALL HOTELS
export const getHotel = async (req, res) => {

    try {

        const hotels = await Hotel.find().populate(
            "owner",
            "name email"
        );

        res.status(200).json(hotels);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};



// GET SINGLE HOTEL
export const getHotelById = async (req, res) => {

    try {

        const hotel = await Hotel.findById(req.params.id);

        if (!hotel) {
            return res.status(404).json({
                message: "Hotel not found",
            });
        }

        return res.status(200).json(hotel);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};



// UPDATE HOTEL
export const updateHotel = async (req, res) => {

    try {

        const hotel = await Hotel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        return res.status(200).json({
            message: "Hotel Updated",
            hotel,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};



// DELETE HOTEL
export const deleteHotel = async (req, res) => {

    try {

        await Hotel.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Hotel Deleted",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};