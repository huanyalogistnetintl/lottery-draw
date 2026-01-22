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

export const removeParticipant = async (name: string) => {
  try {
    // We use deleteMany just in case of duplicates, 
    // though ideally names should be unique or you should use IDs.
    await prisma.participant.deleteMany({
      where: { name: name },
    });

    // This is crucial: it tells Next.js to refresh the data on all pages
    revalidatePath("/", "layout"); 
    return { success: true };
  } catch (error) {
    console.error("Failed to remove participant:", error);
    return { success: false, error: "Failed to remove participant" };
  }
};