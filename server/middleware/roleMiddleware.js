export const authorizeRoles=(...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.json({message:"Access denied"})
        }
        next();
    }
}