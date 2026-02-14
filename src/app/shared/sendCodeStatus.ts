import { Response } from "express";

interface IResponseData<T>{
  httpStatusCode:number
  success:boolean,
  data?:T,
  message:string,
  error?:string
}


 export const sendResponese=<T>(res:Response,responseData:IResponseData<T>)=>{
  const {success,httpStatusCode,message,data}=responseData;
  res.status(httpStatusCode).json({
    success,
    message,
    data
  })
}
