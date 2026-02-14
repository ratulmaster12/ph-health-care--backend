
import {  Request, Response } from "express";
import { SpecaillyService } from "./specailly.service";
import { catchAsync } from "../../app/shared/catchAsync";
import { sendResponese } from "../../app/shared/sendCodeStatus";


const createSpecailly = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;

  const result = await SpecaillyService.createSpecailly(payload);
 sendResponese(res,{
  httpStatusCode:200,
  success:true,
  message:"Specialties fetch seccessfully",
  data:result
 })
});

const getAllSpecialties = catchAsync(async (req: Request, res: Response) => {
  const result = await SpecaillyService.getAllSpecialties();
 sendResponese(res,{
  httpStatusCode:200,
  success:true,
  message:"Specialties fetch seccessfully",
  data:result
 })
});

const deletedSpecialties = 
 catchAsync(async (req: Request, res: Response) =>{
  const { id } = req.params;
  const result=await SpecaillyService.deletedSpecialties(id as string)
  sendResponese(res,{
  httpStatusCode:200,
  success:true,
  message:"Specialties fetch seccessfully",
  data:result
 })
 })

export const SpecaillyController = {
  createSpecailly,
  getAllSpecialties,
  deletedSpecialties,
};
