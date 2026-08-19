
import {
  Component,
  inject,
  OnInit,
  signal
} from "@angular/core";

import { FormsModule } from "@angular/forms";

import {
  CustomerService
} from "../../core/service/customer";

import type {
  Customer,
  CreateCustomerInput
} from "../../models/customer";

@Component({
  selector: "app-customers",
  imports: [
    FormsModule
  ],
  templateUrl: "./customer.html",
  styleUrl: "./customer.css"
})
export class Customercomponent implements OnInit {

  private readonly customerService =
    inject(CustomerService);

  customers =
    signal<Customer[]>([]);

  loading =
    signal(false);

  message =
    signal("");

  editingCustomerId =
    signal<string | null>(null);

  form: CreateCustomerInput = {
    name: "",
    email: "",
    phone: "",
    city: ""
  };


  ngOnInit(): void {
    this.loadCustomers();
  }


  loadCustomers(): void {

    this.loading.set(true);
    this.message.set("");

    this.customerService
      .getCustomers()
      .subscribe({

        next: (response) => {

          this.customers.set(
            response.data
          );

          this.loading.set(false);
        },

        error: () => {

          this.message.set(
            "Could not load customers"
          );

          this.loading.set(false);
        }
      });
  }


  resetForm(): void {

    this.form = {
      name: "",
      email: "",
      phone: "",
      city: ""
    };
  }


  saveCustomer(): void {

    this.message.set("");

    const editingId =
      this.editingCustomerId();


    if (editingId) {

      this.customerService
        .updateCustomer(
          editingId,
          this.form
        )
        .subscribe({

          next: () => {

            this.message.set(
              "Customer updated successfully"
            );

            this.cancelEdit();

            this.loadCustomers();
          },

          error: () => {

            this.message.set(
              "Could not update customer"
            );
          }
        });

      return;
    }


    this.customerService
      .createCustomer(this.form)
      .subscribe({

        next: () => {

          this.message.set(
            "Customer created successfully"
          );

          this.resetForm();

          this.loadCustomers();
        },

        error: () => {

          this.message.set(
            "Could not create customer"
          );
        }
      });
  }


  deleteCustomer(id: string): void {

    const confirmed =
      window.confirm(
        "Delete this customer?"
      );

    if (!confirmed) {
      return;
    }


    this.customerService
      .deleteCustomer(id)
      .subscribe({

        next: () => {

          this.message.set(
            "Customer deleted"
          );

          this.loadCustomers();
        },

        error: () => {

          this.message.set(
            "Could not delete customer"
          );
        }
      });
  }


  startEdit(
    customer: Customer
  ): void {

    this.editingCustomerId
      .set(customer._id);

    this.form = {

      name: customer.name,

      email: customer.email,

      phone: customer.phone,

      city: customer.city
    };
  }


  cancelEdit(): void {

    this.editingCustomerId.set(
      null
    );

    this.resetForm();
  }

}