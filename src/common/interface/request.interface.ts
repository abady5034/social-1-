import type { Request } from "express";
import { IUser } from "./index.js";

export interface IRequest extends Request {
  user: IUser;
}
