import { Router } from "express";
import type { Request, Response } from 'express'
import userService from "./user.service"
import { auth, IRequest, response, validation } from "../../common/index";
import { followSchema, getProfileSchema, getUserSchema, priacyControlSchema, searchSchema, updateUserSchema } from "./user.validation";

const router = Router({ strict: true, caseSensitive: true });

router.get(
  "/",
  async (
    req: Request,
    res: Response,
  ): Promise<Response> => {
    return res.status(200).json({ message: "Done From User" });
  },
);

router.get("/me", validation({ schema: getProfileSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.getProfile(req.user)
  response({ res, ...data })
})

router.get("/follow/:id", validation({ schema: followSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.follow(req.user, req.params)
  response({ res, ...data })
})

router.get("/unfollow/:id", validation({ schema: followSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.unfollow(req.user, req.params)
  response({ res, ...data })
})

router.get("/search", validation({ schema: searchSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.search(req.user, req.query)
  response({ res, ...data })
})


router.get("/:id", validation({ schema: getUserSchema }), auth, async (req: Request, res: Response) => {
  let data = await userService.getUser(req.params)
  response({ res, ...data })
})

router.put("/me", validation({ schema: updateUserSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.updateUser(req.user, req.body)
  response({ res, ...data })
})

router.put("/me/priacy-control", validation({ schema: priacyControlSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await userService.priacyControl(req.user, req.body)
  response({ res, ...data })
})
export default router