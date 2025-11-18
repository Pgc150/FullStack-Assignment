import express from "express";
import { getStore,addStore } from "../Controller/storeController.js";
const router = express.Router();

router.post('/add',addStore)
router.get('/list',getStore)
export default router