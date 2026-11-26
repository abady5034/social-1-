import jwt, { JwtPayload } from "jsonwebtoken";

import {
    NotFoundException,
    UnAuthorizedException
} from "../exception/application.exception";
import { userModel } from "../../database/model/user.model";
import type { NextFunction, Response } from "express";
import { IRequest } from "../interface/index";
import { env } from "../../config/env.service";


export const auth = async (
    req: IRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const [flag, token] = req.headers.authorization?.split(" ") ?? [];
        if (flag !== "Bearer" || !token) throw new UnAuthorizedException({ message: "Auth Users Only" });
        const decoded = jwt.decode(token);
        if (!decoded || typeof decoded === "string") throw new UnAuthorizedException({ message: "Invalid Token" });

        const signature =
            decoded.aud === "admin"
                ? env.adminAccessSign
                : env.userAccessSign;

        const decodedData = jwt.verify(token, signature) as JwtPayload;

        if (typeof decodedData.id !== "string") {
            throw new UnAuthorizedException({ message: "Invalid Token" });
        }

        const user = await userModel.findById(decodedData.id);

        if (!user) {
            throw new NotFoundException({ message: "Email not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
};