import express from "express";
import { createRace, getAllRaces, getRaceById } from "../controller/race.js";
import {
  createCharacter,
  getAllCharacters,
  getCharacterById,
} from "../controller/character.js";
import {
  createClass,
  getAllClasses,
  getClassById,
} from "../controller/class.js";
import authenticateUser from "../../../middleware/authenticateUser.js";

const router = express.Router();

// Race
router.post("/race/new", authenticateUser, createRace);
router.get("/race", authenticateUser, getAllRaces);
router.get("/race/:id", authenticateUser, getRaceById);

// Character
router.post("/character/new", authenticateUser, createCharacter);
router.get("/character", authenticateUser, getAllCharacters);
router.get("/character/:id", authenticateUser, getCharacterById);

// Class
router.post("/class/new", authenticateUser, createClass);
router.get("/class", authenticateUser, getAllClasses);
router.get("/class/:id", authenticateUser, getClassById);

export default router;
