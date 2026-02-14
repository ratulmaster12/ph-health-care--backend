import express, { Request, Response } from "express";
import { prisma } from "./app/lib/prisma";

import { IndexRoute } from "./app/routes";

const app = express();

app.use(express.json());
app.use("/api/v1", IndexRoute);

app.get("/", async (_req: Request, res: Response) => {
  const specially = await prisma.specially.create({
    data: {
      title: "CardiolOGY",
    },
  });
  res.status(201).json({
    sucess: true,
    message: "API is working",
    data: specially,
  });
});

export default app;
