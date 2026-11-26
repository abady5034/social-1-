"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = void 0;
const index_1 = require("../index");
const authorization = ({ roles }) => {
    return async (req, res, next) => {
        if (req.user.role && !roles.includes(req.user.role))
            throw new index_1.ForbiddenException({ message: "Not allowed" });
        next();
    };
};
exports.authorization = authorization;
