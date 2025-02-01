import express from "express";
import cors from "cors";
import { errorHandler } from "./app/interfaces/middlewares/error.js";
//routes
import authRouter from "./app/interfaces/routes/authRoutes.js";
import votePlaceRouter from "./app/interfaces/routes/votePlaceRoutes.js";
import userRouter from "./app/interfaces/routes/userRoutes.js";
import peopleRouter from "./app/interfaces/routes/peopleRoutes.js";
import departamentRouter from "./app/interfaces/routes/departamentRoutes.js";
import municipalityRouter from "./app/interfaces/routes/municipalityRoutes.js";
import candidateRouter from "./app/interfaces/routes/candidateRoutes.js";
import campaignRouter from "./app/interfaces/routes/campaignRoutes.js";

//cors options
import { optionsCors } from "./app/interfaces/middlewares/cors.js";

const app = express();
app.use(express.json());
app.use(cors(optionsCors));
app.options("*", cors(optionsCors));
app.disable("x-powered-by");
const PORT = process.env.PORT ?? 2020;

import "./app/utils/auth/index.js";

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/people", peopleRouter);
app.use("/departaments", departamentRouter);
app.use("/municipalities", municipalityRouter);
app.use("/candidates", candidateRouter);
app.use("/vote-places", votePlaceRouter);
app.use("/campaigns", campaignRouter);


app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});
