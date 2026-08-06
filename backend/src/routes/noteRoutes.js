import express from "express";

import { createNoteController } from "../controllers/noteController/createNoteController.js";
import { getAllNotesController } from "../controllers/noteController/getAllNoteController.js";
import { getSingleNoteController } from "../controllers/noteController/getSingleNoteController.js";
import { updateNoteController } from "../controllers/noteController/updateNoteController.js";
import { deleteNoteController } from "../controllers/noteController/deleteController.js";

import authMiddleware from "../middleware/authMiddleware.js";


const noteRouter = express.Router();
noteRouter.use(authMiddleware);
noteRouter.post("/", createNoteController);
noteRouter.get("/", getAllNotesController);
noteRouter.get("/:id", getSingleNoteController);
noteRouter.put("/:id", updateNoteController);
noteRouter.delete("/:id", deleteNoteController);


export default noteRouter;