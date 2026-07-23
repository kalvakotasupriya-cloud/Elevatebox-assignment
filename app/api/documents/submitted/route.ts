import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  try {
    const documents = await prisma.document.findMany({
      where: {
        status: "SUBMITTED",
      },
      include: {
        owner: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(documents);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch submitted documents" },
      { status: 500 }
    );
  }
}