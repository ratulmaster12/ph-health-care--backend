import { prisma } from "../../app/lib/prisma";
import { Specially } from "../../generated/prisma/client";

const createSpecailly = async (payload: Specially): Promise<Specially> => {
  const specailly = await prisma.specially.create({
    data: payload,
  });
  return specailly;
};

const getAllSpecialties = async (): Promise<Specially[]> => {
  const specialties = await prisma.specially.findMany();
  return specialties;
};

const deletedSpecialties = async (id: string): Promise<Specially> => {
  const specailly = await prisma.specially.delete({
    where: { id },
  });
  return    specailly
};

export const SpecaillyService = {
  createSpecailly,
  getAllSpecialties,
  deletedSpecialties,
};
