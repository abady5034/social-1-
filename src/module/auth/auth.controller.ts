import { Router } from "express";
import type { Request, Response } from "express";
import authService from "./auth.service";
import { response } from "../../common/index";
import { validation } from "../../common/middleware/validator.middleware";
import { confirmforgetPasswordSchema, forgetPasswordSchema, loginSchema, newPasswordSchema, resendOtpSchema, resetPasswordSchema, rotateTokenSchema, signUpSchema, verifyAccountSchema } from "./auth.validation";

const router = Router({ strict: true, caseSensitive: true });

router.get("/check-health", async (req: Request, res: Response): Promise<Response> => {
  return res.status(200).json({ message: "Done From Auth" });
});

router.post(
  "/signup",
  validation({ schema: signUpSchema }),
  async (req: Request, res: Response) => {
    let data = await authService.signup(req.body);
    response({ res, ...data });
  },
);

router.post("/verify-account", validation({ schema: verifyAccountSchema }), async (req: Request, res: Response) => {
  let data = await authService.verifyAccount(req.body)
  response({ res, ...data })
})


router.post("/resnd-otp", validation({ schema: resendOtpSchema }), async (req: Request, res: Response) => {
  let data = await authService.resendOtp(req.body);
  response({ res, ...data })
})

router.post("/login", validation({ schema: loginSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.login(req.body, issuer);
  response({ res, ...data })
})

router.post("/rotateToken", validation({ schema: rotateTokenSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.rotateToken(req.body, issuer);
  response({ res, ...data })
})

router.post("/forget-password", validation({ schema: forgetPasswordSchema }), async (req: Request, res: Response) => {
  let data = await authService.forgetPassword(req.body);
  response({ res, ...data })
})

router.post("/rotateToken", validation({ schema: confirmforgetPasswordSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.confirmforgetPassword(req.body, issuer);
  response({ res, ...data })
})

router.post("/forget-password", validation({ schema: newPasswordSchema }), async (req: Request, res: Response) => {
  let data = await authService.newPassword(req.body);
  response({ res, ...data })
})

router.post("/reset-password", validation({ schema: resetPasswordSchema }), async (req: Request, res: Response) => {
  let data = await authService.resetPassword(req.body, req.body);
  response({ res, ...data })
})

export default router;
