export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  createdAt?: string;
  updatedAt?: string;
}


export interface CreateCustomerInput {
  name: string;
  email: string;
  phone: string;
  city: string;
}


export type UpdateCustomerInput =
  Partial<CreateCustomerInput>;