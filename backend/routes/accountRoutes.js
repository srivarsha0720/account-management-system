import express from "express";
import {getBalance,transferMoney,getStatement} from "../controllers/accountController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
const router=express.Router();
router.get("/balance",verifyToken,getBalance);
router.post("/transfer",verifyToken,transferMoney);
router.get("/statement",verifyToken,getStatement);
export default router;