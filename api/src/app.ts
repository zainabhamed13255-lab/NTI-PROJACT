import express from "express";
import cors from "cors";

import carRoutes from "./routes/car.routes"; 
import customerRoutes from "./routes/customer.routes";

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:4200"
}));

// chack api
app.get("/api/health", (_request, response) => {
  response.json({
    success: true,
    message: "API is running"
  });
});


app.use("/api/cars", carRoutes);
app.use("/api/customers", customerRoutes);

export default app;