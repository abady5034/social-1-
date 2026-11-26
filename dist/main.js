"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = __importDefault(require("./module/auth/auth.controller"));
const user_controller_1 = __importDefault(require("./module/user/user.controller"));
const index_1 = require("./common/index");
const connection_1 = require("./database/connection");
const env_service_1 = require("./config/env.service");
const app = (0, express_1.default)();
const port = env_service_1.env.port;
app.use(index_1.globalHandlingError);
app.use(index_1.limit);
app.use(index_1.corsOrigin);
app.use(express_1.default.json());
app.use("/auth", auth_controller_1.default);
app.use("/user", user_controller_1.default);
(0, connection_1.dbConnection)();
index_1.redis.connect();
app.post("/", async (req, res) => {
    return res.status(200).json({ message: "Done", data: req.body.num });
});
app.listen(port, () => {
    console.log("Server is running");
});
