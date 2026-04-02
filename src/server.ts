/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";
import { seedSuperAdmin } from "./app/utils/seedSuperAdmin";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(
      envVars.DB_URL,
    );
    console.log("Connect to db");

    server = app.listen(envVars.PORT, () => {
      console.log(`Server is listen to the port ${envVars.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

//Ife function for call server and super admin one by one.
( async()=>{
  await startServer()
  await seedSuperAdmin()
})();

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
