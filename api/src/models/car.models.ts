import {
  model,
  Schema
} from "mongoose";

export type FuelType =
  | "Petrol"
  | "Diesel"
  | "Electric"
  | "Hybrid";

export type TransmissionType =
  | "Automatic"
  | "Manual";

export interface CarDocument {
  brand: string;
  model: string;
  year: number;
  description: string;
  price: number;
  color: string;
  fuelType: FuelType;
  transmission: TransmissionType;
  mileage: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const carSchema =
  new Schema<CarDocument>(
    {
      brand: {
        type: String,
        required: true,
        trim: true
      },

      model: {
        type: String,
        required: true,
        trim: true
      },

      year: {
        type: Number,
        required: true,
        min: 1900
      },

      description: {
        type: String,
        required: true,
        trim: true
      },

      price: {
        type: Number,
        required: true,
        min: 0
      },

      color: {
        type: String,
        required: true,
        trim: true
      },

      fuelType: {
        type: String,
        enum: [
          "Petrol",
          "Diesel",
          "Electric",
          "Hybrid"
        ],
        required: true
      },

      transmission: {
        type: String,
        enum: [
          "Automatic",
          "Manual"
        ],
        required: true
      },

      mileage: {
        type: Number,
        required: true,
        min: 0
      },

      active: {
        type: Boolean,
        default: true
      }
    },

    {
      timestamps: true
    }
  );

export const Car =
  model<CarDocument>(
    "Car",
    carSchema
  );