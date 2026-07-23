import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const { id, status } = await request.json();

    const document = await prisma.document.update({
      where: {
        id,
      },
      data: {
        status,
        version: {
          increment: 1,
        },
      },
    });
    await prisma.auditLog.create({
  data: {
    documentId: document.id,
    userId: 3,
    action:
      status === "APPROVED"
        ? "Document Approved"
        : "Document Rejected",
    oldStatus: "SUBMITTED",
    newStatus: status,
  },
});
    return NextResponse.json(document);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to review document" },
      { status: 500 }
    );
  }
}