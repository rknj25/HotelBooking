import express from 'express';
import { addHotel, deleteHotel, getHotel, getHotelById, updateHotel } from '../controllers/hotelController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { checkHotelOwnership } from '../middleware/ownershipMiddleware.js';

const router=express.Router();

router.get('/',getHotel);
router.get('/:id',getHotelById);

router.post('/add',protect,authorizeRoles("owner","admin"),addHotel);
router.put('/:id',protect,authorizeRoles("owner","admin"),checkHotelOwnership,updateHotel);
router.delete('/:id',protect,authorizeRoles("owner","admin"),checkHotelOwnership,deleteHotel);

export default router;