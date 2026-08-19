export type FuelType =
  | "Petrol"
  | "Diesel"
  | "Electric"
  | "Hybrid";

export type TransmissionType =
  | "Automatic"
  | "Manual";


export interface Car {
  _id: string;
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
  createdAt?: string;
  updatedAt?: string;
}


export interface CreateCarInput {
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
}


export type UpdateCarInput =
  Partial<CreateCarInput>;