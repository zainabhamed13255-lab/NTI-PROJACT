import {
  Routes
} from "@angular/router";

import {
  CarComponent
} from "./pages/car/car";

import {
  Customercomponent
} from "./pages/customer/customer";


export const routes: Routes = [

  {
    path: "",
    redirectTo: "car",
    pathMatch: "full"
  },

  {
    path: "car",
    component: CarComponent
  },

  {
    path: "customer",
    component: Customercomponent
  },

  {
    path: "**",
    redirectTo: "car"
  }

];