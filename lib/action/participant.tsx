/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const ParticipantSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

export const createParticipant = async (prevState: any, formData: FormData) => {
  const validatedFields = ParticipantSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      Error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.participant.create({
      data: {
        name: validatedFields.data.name,
      },
    });
  } catch (error) {
    console.error(error);
    return { message: "Failed to create participant" };
  }

  revalidatePath("/participants");
  redirect("/participants");
};