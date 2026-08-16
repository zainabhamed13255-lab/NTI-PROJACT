import {
  model,
  Schema
} from "mongoose";

export interface CustomerDocument {
  name: string;
  email: string;
  phone: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
}

const customerSchema =
  new Schema<CustomerDocument>(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },

      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
      },

      phone: {
        type: String,
        required: true,
        trim: true
      },

      city: {
        type: String,
        required: true,
        trim: true
      }
    },

    {
      timestamps: true
    }
  );

export const Customer =
  model<CustomerDocument>(
    "Customer",
    customerSchema
  );