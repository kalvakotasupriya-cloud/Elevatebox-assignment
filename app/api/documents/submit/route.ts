import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const { id } = await request.json();

    const document = await prisma.document.update({
      where: {
        id,
      },
      data: {
        status: "SUBMITTED",
        version: {
          increment: 1,
        },
      },
    });
    await prisma.auditLog.create({
  data: {
    documentId: document.id,
    userId: document.ownerId,
    action: "Submitted for Review",
    oldStatus: "DRAFT",
    newStatus: "SUBMITTED",
  },
});

    return NextResponse.json(document);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to submit document" },
      { status: 500 }
    );
  }
}