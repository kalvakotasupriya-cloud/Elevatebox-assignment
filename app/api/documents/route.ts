import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const { title, body, ownerId } = await request.json();

    const document = await prisma.document.create({
      data: {
        title,
        body,
        ownerId: Number(ownerId),
      },
    });

    console.log("✅ Document created:", document);

    try {
      const log = await prisma.auditLog.create({
        data: {
          documentId: document.id,
          userId: Number(ownerId),
          action: "Document Created",
          oldStatus: null,
          newStatus: "DRAFT",
        },
      });

      console.log("✅ Audit log created:", log);
    } catch (auditError) {
      console.error("❌ Audit log failed:", auditError);
    }

    return NextResponse.json(document);
  } catch (error) {
    console.error("❌ Document creation failed:", error);

    return NextResponse.json(
      { message: "Failed to create document" },
      { status: 500 }
    );
  }
}