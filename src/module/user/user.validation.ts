import z from "zod";
import { PrivacyAccountEnum } from "../../common/index";

export const getProfileSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    })
}

export const searchSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    query: (lang: string) => z.object({
        name: z.string(),
        limit: z.number().optional()
    })
}

export const followSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        id: z.string(),
    })
}

export const getUserSchema = {
    params: (lang: string) => z.object({
        id: z.string(),
    })
}
export const updateUserSchema = {
    body: (lang: string) => z.object({
        name: z.string().optional(),
        age: z.number().optional(),
        phoneNumber: z.string().optional(),
        bio: z.string().optional(),
    })
}

export const priacyControlSchema = {
    body: (lang: string) => z.object({
        priacyControl: z.enum(PrivacyAccountEnum)
    })
}
