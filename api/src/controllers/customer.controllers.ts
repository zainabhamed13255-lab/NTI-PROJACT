import type {
  Request,
  Response
} from "express";

import {
  Customer
} from "../models/customer.models";


// Create a new customer
export async function createCustomer(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const customer =
      await Customer.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: customer
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create customer"
    });

  }
}


// Get all customers
export async function getCustomers(
  _request: Request,
  response: Response
): Promise<void> {

  const customers =
    await Customer
      .find()
      .sort({
        createdAt: -1
      });

  response.json({
    success: true,
    count: customers.length,
    data: customers
  });
}


// Get a customer by ID
export async function getCustomerById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const customer =
      await Customer.findById(
        request.params.id
      );

    if (!customer) {

      response.status(404).json({
        success: false,
        message: "Customer not found"
      });

      return;
    }

    response.json({
      success: true,
      data: customer
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid customer id"
    });

  }
}


// Update a customer by ID
export async function updateCustomer(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const customer =
      await Customer.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!customer) {

      response.status(404).json({
        success: false,
        message: "Customer not found"
      });

      return;
    }

    response.json({
      success: true,
      data: customer
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update customer"
    });

  }
}


// Delete a customer by ID
export async function deleteCustomer(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const customer =
      await Customer.findByIdAndDelete(
        request.params.id
      );

    if (!customer) {

      response.status(404).json({
        success: false,
        message: "Customer not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Customer deleted"
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid customer id"
    });

  }
}