import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/search - Search content
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const limit = parseInt(searchParams.get("limit") || "20");

    if (!query || query.length < 2) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }

    const contents = await prisma.content.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: query } },
          { description: { contains: query } },
        ],
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
      },
      take: limit,
      orderBy: { viewCount: "desc" },
    });

    const transformedContents = contents.map((content: typeof contents[number]) => ({
      ...content,
      genres: content.genres.map((cg: typeof content.genres[number]) => cg.genre),
    }));

    return NextResponse.json({
      success: true,
      data: transformedContents,
    });
  } catch (error) {
    console.error("Error searching content:", error);
    return NextResponse.json(
      { success: false, error: "Search failed" },
      { status: 500 }
    );
  }
}
