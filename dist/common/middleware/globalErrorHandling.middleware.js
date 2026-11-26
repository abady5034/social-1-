"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalHandlingError = void 0;
const index_1 = require("../index");
const globalHandlingError = (err, req, res, next) => {
    (0, index_1.response)({
        res,
        status: err.status ?? 500,
        data: { message: err.message, stack: err.stack, extra: err.cause ?? null },
    });
};
exports.globalHandlingError = globalHandlingError;
