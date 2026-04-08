import express from "express";
import { MyName, AllBooks } from "../controllers/controller.ts";

const router = express.Router();

router.get("/myName", MyName);
router.get("/GetAllBooks", AllBooks);

export default router;