/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://shakil000:shakil000@cluster0.glpjidx.mongodb.net/Tour-Management-System-Backend?appName=Cluster0",
    );
    console.log("Connect to db");

    server = app.listen(5000, () => {
      console.log("Server is listen to the port 5000");
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

// ! unhandledRejection..................................
process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection Detected.... Server is Shutting Down...", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
// ! UncaughtException..................................
process.on("uncaughtException", (err) => {
  console.log("Uncaught Exception Detected.... Server is Shutting Down...", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
// ! Sigterm..................................
process.on("SIGTERM", () => {
  console.log("Sigterm Signal detected.... Server is Shutting Down...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
// ! Sigint..................................
process.on("SIGINT", () => {
  console.log("Sigint Signal detected.... Server is Shutting Down...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

// ! Rejection line of code.................unhandledRejection...........................
// Promise.reject(new Error("Error re error"))


// ! Rejection line of code.................UncaughtException...........................
// throw new Error("Ore Error")
