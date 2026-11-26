"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const index_js_1 = require("../index.js");
const validation = ({ schema }) => {
    return (req, res, next) => {
        let lang = req.headers["accept-language"];
        let validationError = [];
        for (let key of Object.keys(schema)) {
            let currentSchema = schema[key];
            if (!currentSchema)
                continue;
            let value = currentSchema(lang).safeParse(req[key]);
            if (!value.success)
                validationError.push({ key, issue: value.error.issues });
        }
        if (validationError.length > 0)
            throw new index_js_1.BadRequestException({
                message: "Invalid Data",
                cause: validationError,
            });
        next();
    };
};
exports.validation = validation;
