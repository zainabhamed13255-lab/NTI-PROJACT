import {
  Router
} from "express";

import {
  createCar,
  deleteCar,
  getCarById,
  getCars,
  updateCar
} from "../controllers/car.controllers";

const router = Router();

router.post(
  "/",
  createCar
);

router.get(
  "/",
  getCars
);

router.get(
  "/:id",
  getCarById
);

router.patch(
  "/:id",
  updateCar
);

router.delete(
  "/:id",
  deleteCar
);

export default router;