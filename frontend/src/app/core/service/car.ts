
import {
  inject,
  Injectable
} from "@angular/core";

import {
  HttpClient
} from "@angular/common/http";

import {
  Observable
} from "rxjs";

import {
  API_BASE_URL
} from "../api.config";

import type {
  ApiResponse
} from "../../models/api-reponse";

import type {
  Car,
  CreateCarInput,
  UpdateCarInput
} from "../../models/car";

@Injectable({
  providedIn: "root"
})
export class CarService {

  private readonly http =
    inject(HttpClient);

  private readonly url =
    `${API_BASE_URL}/cars`;


  // Get all cars
  getCars(): Observable<ApiResponse<Car[]>> {
    return this.http.get<ApiResponse<Car[]>>(
      this.url
    );
  }


  // Get a car by ID
  getCarById(
    id: string
  ): Observable<ApiResponse<Car>> {

    return this.http.get<ApiResponse<Car>>(
      `${this.url}/${id}`
    );
  }


  // Create a new car
  createCar(
    car: CreateCarInput
  ): Observable<ApiResponse<Car>> {

    return this.http.post<ApiResponse<Car>>(
      this.url,
      car
    );
  }


  // Delete a car
  deleteCar(
    id: string
  ): Observable<{
    success: boolean;
    message: string;
  }> {

    return this.http.delete<{
      success: boolean;
      message: string;
    }>(
      `${this.url}/${id}`
    );
  }


  // Update a car
  updateCar(
    id: string,
    updates: UpdateCarInput
  ): Observable<ApiResponse<Car>> {

    return this.http.patch<ApiResponse<Car>>(
      `${this.url}/${id}`,
      updates
    );
  }

}