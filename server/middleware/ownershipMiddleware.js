import Hotel from "../models/Hotel.js";

export const checkHotelOwnership=async(req,res,next)=>{
    try{
        const hotel=await Hotel.findById(req.params.id);
        if(!hotel){
             return res.status(404).json({
                message: "Hotel not found",
            });
        }
        if(req.user.role==="admin"){
            next();
            return;
        }
        if(hotel.owner.toString()!==req.user._id.toString)
        {
             return res.status(403).json({
                message: "You are not owner of this hotel",
            });
        }
        next();
    }
    catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
}