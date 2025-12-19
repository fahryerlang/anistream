import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/genres - Get all genres
export async function GET() {
  try {
    const genres = await prisma.genre.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: { contents: true },
        },
      },
    });

    const transformedGenres = genres.map((genre: typeof genres[number]) => ({
      ...genre,
      contentCount: genre._count.contents,
    }));

    return NextResponse.json({
      success: true,
      data: transformedGenres,
    });
  } catch (error) {
    console.error("Error fetching genres:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch genres" },
      { status: 500 }
    );
  }
}
