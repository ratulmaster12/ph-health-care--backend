import { catchAsync } from "../../app/shared/catchAsync";
import { Request, Response } from "express";
import { AuthServerice } from "./auth.service";
import { sendResponese } from "../../app/shared/sendCodeStatus";



const registerPatient = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await AuthServerice.registerPatient(payload);


  sendResponese(res, {
    httpStatusCode: 201,
    success: true,
    message: "Patient registered successfully",
    data: result
  });
});

const loginUser = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await AuthServerice.loginUser(payload);


  sendResponese(res, {
    httpStatusCode: 201,
    success: true,
    message: "Patient login is  successfully",
    data: result
  });
});





export const AuthController={
    registerPatient,
    loginUser
}