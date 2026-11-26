"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvents = void 0;
const node_events_1 = require("node:events");
const index_js_1 = require("../index.js");
exports.emailEvents = new node_events_1.EventEmitter();
exports.emailEvents.on("sendOtpEmail", async ({ recipients, purpose, otp, expireIn = 5, }) => {
    await (0, index_js_1.sendOtpEmail)({
        recipients,
        otp,
        purpose,
        expireIn,
    });
});
