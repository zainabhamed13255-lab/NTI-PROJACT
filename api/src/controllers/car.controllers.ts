import type {
  Request,
  Response
} from "express";

import {
  Car
} from "../models/car.models";


// Create a new car
export async function createCar(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const car =
      await Car.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: car
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create car"
    });

  }
}


// Get all cars
export async function getCars(
  _request: Request,
  response: Response
): Promise<void> {

  try {

    const cars =
      await Car
        .find()
        .sort({
          createdAt: -1
        });

    response.json({
      success: true,
      count: cars.length,
      data: cars
    });

  } catch (error) {

    response.status(500).json({
      success: false,
      message: "Could not load cars"
    });

  }
}


// Get a single car by id
export async function getCarById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const car =
      await Car.findById(
        request.params.id
      );

    if (!car) {

      response.status(404).json({
        success: false,
        message: "Car not found"
      });

      return;
    }

    response.json({
      success: true,
      data: car
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid car id"
    });

  }
}


// Update a car by id
export async function updateCar(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const car =
      await Car.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!car) {

      response.status(404).json({
        success: false,
        message: "Car not found"
      });

      return;
    }

    response.json({
      success: true,
      data: car
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update car"
    });

  }
}


// Delete a car by id
export async function deleteCar(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const car =
      await Car.findByIdAndDelete(
        request.params.id
      );

    if (!car) {

      response.status(404).json({
        success: false,
        message: "Car not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Car deleted successfully"
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid car id"
    });

  }
}