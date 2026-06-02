import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import dbConnect from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import hotelRoutes from './routes/hotelRoutes.js';

dotenv.config();
dbConnect();

const app=express();
app.use(cors());
app.use(express.json());




app.get('/',(req,res)=>{
    res.send("hotel Booking API Running..")
})

app.use('/api/auth',authRoutes);
app.use('/api/user',userRouter);
app.use('/api/hotel',hotelRoutes)
const PORT= process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`Server Started on ${PORT}`);
    
})
