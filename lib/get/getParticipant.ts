import { prisma } from "../prisma";

export async function getParticipant() {
    try {
        const ship = await prisma.participant.findMany();
        return ship;
    } catch (error) {
        console.error('Error fetching writers', error);
        throw error;
    }
}