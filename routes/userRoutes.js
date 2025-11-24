import express from "express";
import {
  getUsers,
  getUsersByid,
  getUsersByname
} from "../controllers/userControllers.js";

const router = express.Router();

router.get("/users", getUsers);
router.get("/users/:id", getUsersByid);
router.get("/users/name/:name", getUsersByname);

export default router;