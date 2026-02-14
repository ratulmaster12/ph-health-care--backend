import { Router } from "express";
import { SpecaillyController } from "./specailly.controller";

const router = Router();

router.post("/", SpecaillyController.createSpecailly);

router.get("/", SpecaillyController.getAllSpecialties);

router.delete("/:id", SpecaillyController.deletedSpecialties);

export const SpecialtyRoutes = router;
