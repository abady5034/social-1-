import express, { response } from "express";
import type { Response, Request } from "express";
import authRouter from "./module/auth/auth.controller";
import userRouter from "./module/user/user.controller";
import { globalHandlingError, limit, corsOrigin, redis } from "./common/index";
import { dbConnection } from "./database/connection";
import { env } from "./config/env.service";

const app = express();
const port: number = env.port;

app.use(globalHandlingError);
app.use(limit);
app.use(corsOrigin);
app.use(express.json());
app.use("/auth", authRouter);
app.use("/user", userRouter);

dbConnection();
redis.connect();

app.post("/", async (req: Request, res: Response): Promise<Response> => {
  return res.status(200).json({ message: "Done", data: req.body.num });
});



app.listen(port, () => {
  console.log("Server is running");
});






app.get("/", (req: Request, res: Response) => {
  // res.json("dvjsdlkv")

})