import express, { Request, Response } from 'express';
// import { router } from './app/modules/user/user.route';
import cors from "cors"
import { router } from './app/routes';
import { globalErrorHandler } from './app/middlewares/globalErrorHandler';
import notFound from './app/middlewares/notFound';



const app = express();

app.use(express.json());
app.use(cors())

// !connect with routes....................
app.use("/api/v1", router);

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "Welcome to Tout Management System Backend"
    })
})

//! Global error handle
app.use(globalErrorHandler) 

// ! Not Found Route....................
app.use(notFound)
export default app;