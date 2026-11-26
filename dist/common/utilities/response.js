"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.response = void 0;
const response = ({ res, status = 200, message = "Done", data = null, }) => {
    res.status(status).json({ message, data });
};
exports.response = response;
