"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseRepo = void 0;
const index_js_1 = require("../common/index.js");
class DatabaseRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    async create({ data }) {
        return await this.model.create(data);
    }
    async findOne({ filter, select, populate, }) {
        let query = this.model.findOne(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return await query;
    }
    async findAll({ filter, select, populate, limit, skip, sort, }) {
        let query = this.model.find(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        if (sort) {
            query = query.sort(sort);
        }
        if (skip !== undefined) {
            query = query.skip(skip);
        }
        if (limit !== undefined) {
            query = query.limit(limit);
        }
        return await query;
    }
    async findById({ id, select, populate, }) {
        let query = this.model.findById(id);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return await query;
    }
    async updateOne({ filter, data, }) {
        return await this.model.findOneAndUpdate(filter, data, {
            returnDocument: "after",
            runValidators: true,
        });
    }
    async deleteOne({ filter }) {
        return await this.model.deleteOne(filter);
    }
    async exists({ filter }) {
        let user = await this.findOne({ filter });
        if (!user)
            throw new index_js_1.NotFoundException({ message: "User Not Found" });
        return user;
    }
}
exports.DatabaseRepo = DatabaseRepo;
