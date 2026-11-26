"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redis = void 0;
const redis_1 = require("redis");
const env_service_js_1 = require("../../config/env.service.js");
class RedisService {
    client;
    constructor() {
        const url = env_service_js_1.env.redisUrl;
        this.client = (0, redis_1.createClient)({ url });
        this.handelError();
    }
    connect() {
        this.client.connect();
        console.log("Redis Connected");
    }
    handelError() {
        this.client.on("error", (err) => console.log("Redis Error", err));
    }
    set = async ({ key, value, ttl = undefined, }) => {
        if (typeof value !== "string") {
            value = JSON.stringify(value);
        }
        await this.client.set(key, value, { EX: ttl });
    };
    get = async ({ key }) => {
        let data = (await this.client.get(key));
        try {
            data = JSON.parse(data);
        }
        catch {
            data = data;
        }
        return data;
    };
    del = async ({ key }) => await this.client.del(key);
    exists = async ({ key }) => await this.client.exists(key);
    ttl = async ({ key }) => await this.client.ttl(key);
    incr = async ({ key }) => await this.client.incr(key);
    prefix = async ({ prefix }) => await this.client.keys(`${prefix}*`);
    getUserKey = (userId) => `user::${userId.toString()}`;
    getUserOTPKey = (userId) => `OTP::${this.getUserKey(userId)}`;
    getUserTriesKey = (userId) => `Bloked::${this.getUserKey(userId)}`;
    getUserResetKey = (userId) => `Reset Password::${this.getUserKey(userId)}`;
    getNewTokenKey = (userId) => `Token::user::${userId.toString()}`;
}
exports.redis = new RedisService();
