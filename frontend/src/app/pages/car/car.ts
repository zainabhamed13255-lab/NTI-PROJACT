import {
  Component,
  inject,
  OnInit,
  signal
} from "@angular/core";

import { FormsModule } from "@angular/forms";

import { CarService } from "../../core/service/car";

import type {
  Car,
  CreateCarInput
} from "../../models/car";

@Component({
  selector: "app-car",
  imports: [
    FormsModule
  ],
  templateUrl: "./car.html",
  styleUrl: "./car.css"
})
export class CarComponent implements OnInit {

  private readonly carService =
    inject(CarService);

  cars = signal<Car[]>([]);

  loading = signal(false);

  message = signal("");

  editingCarId =
    signal<string | null>(null);

  form: CreateCarInput = {
    brand: "",
    model: "",
    year: 2025,
    description: "",
    price: 0,
    color: "",
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: 0,
    active: true
  };

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.loading.set(true);
    this.message.set("");

    this.carService
      .getCars()
      .subscribe({
        next: (response) => {
          this.cars.set(response.data);
          this.loading.set(false);
        },
        error: () => {
          this.message.set("Could not load cars");
          this.loading.set(false);
        }
      });
  }

  resetForm(): void {
    this.form = {
      brand: "",
      model: "",
      year: 2025,
      description: "",
      price: 0,
      color: "",
      fuelType: "Petrol",
      transmission: "Automatic",
      mileage: 0,
      active: true
    };
  }

  cancelEdit(): void {
    this.editingCarId.set(null);
    this.resetForm();
  }

  saveCar(): void {
    this.message.set("");

    const editingId = this.editingCarId();

    const payload: CreateCarInput = {
      ...this.form,
      year: Number(this.form.year),
      price: Number(this.form.price),
      mileage: Number(this.form.mileage)
    };

    if (editingId) {
      this.carService
        .updateCar(editingId, payload)
        .subscribe({
          next: () => {
            this.message.set("Car updated successfully");
            this.cancelEdit();
            this.loadCars();
          },
          error: () => {
            this.message.set("Could not update car");
          }
        });

      return;
    }

    this.carService
      .createCar(payload)
      .subscribe({
        next: () => {
          this.message.set("Car created successfully");
          this.resetForm();
          this.loadCars();
        },
        error: () => {
          this.message.set("Could not create car");
        }
      });
  }

  deleteCar(id: string): void {
    const confirmed = window.confirm("Delete this car?");

    if (!confirmed) {
      return;
    }

    this.carService
      .deleteCar(id)
      .subscribe({
        next: () => {
          this.message.set("Car deleted");
          this.loadCars();
        },
        error: () => {
          this.message.set("Could not delete car");
        }
      });
  }

  startEdit(car: Car): void {
    this.editingCarId.set(car._id);

    this.form = {
      brand: car.brand,
      model: car.model,
      year: car.year,
      description: car.description,
      price: car.price,
      color: car.color,
      fuelType: car.fuelType,
      transmission: car.transmission,
      mileage: car.mileage,
      active: car.active
    };
  }
}