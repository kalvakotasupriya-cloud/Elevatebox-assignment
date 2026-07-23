import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const { documentId } = await request.json();

    // Update document status to PUBLISHED
    const document = await prisma.document.update({
      where: {
        id: Number(documentId),
      },
      data: {
        status: "PUBLISHED",
        version: {
          increment: 1,
        },
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        documentId: document.id,
        userId: 1, // Admin User
        action: "Document Published",
        oldStatus: "APPROVED",
        newStatus: "PUBLISHED",
      },
    });

    console.log("✅ Document published");
    console.log("✅ Publish audit log created");

    return NextResponse.json(document);
  } catch (error: any) {
  console.error("❌ Publish failed:");
  console.error(error);

  return NextResponse.json(
    {
      message: "Failed to publish document",
      error: error?.message,
    },
    { status: 500 }
  );
}
}