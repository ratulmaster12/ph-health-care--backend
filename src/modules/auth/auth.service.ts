import { auth } from "../../app/lib/auth";
import { prisma } from "../../app/lib/prisma";
import { UserStatus } from "../../generated/prisma/enums";

interface IRegisterPatientPayload {
  name: string;
  email: string;
  password: string;
  contactNumber: string; 
}

const registerPatient = async (payload: IRegisterPatientPayload) => {
  const { email, name, password} = payload;

  const data = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  });

  if (!data?.user) {
    throw new Error("Failed to register user");
  }

  const result = await prisma.$transaction(async (tx) => {
    const patient = await tx.patient.create({
      data: {
        userId: data.user.id,
        name: name,
        email: email,
       
      },
    });

    return {
      ...data,
      patient,
    };
  });

  return result;
};

interface ILoginUserPatien {
  password: string;
  email: string;
}

const loginUser = async (payload: ILoginUserPatien) => {
  const { email, password } = payload;

  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });

  if (!data?.user) {
    throw new Error("Invalid email or password");
  }

  if (data.user.status === UserStatus.BLOCKED) {
    throw new Error("User is Blocked");
  }

  if (data.user.isDeleted || data.user.status === UserStatus.DELETED) {
    throw new Error("User is Deleted");
  }

  return data;
};

export const AuthServerice = {
  registerPatient,
  loginUser,
};