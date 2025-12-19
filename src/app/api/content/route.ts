import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/content - Get all content with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const type = searchParams.get("type"); // MOVIE | SERIES
    const genre = searchParams.get("genre");
    const featured = searchParams.get("featured");
    const limit = parseInt(searchParams.get("limit") || "20");
    const page = parseInt(searchParams.get("page") || "1");
    const sort = searchParams.get("sort") || "createdAt"; // createdAt, rating, viewCount
    const order = searchParams.get("order") || "desc";

    const where: Record<string, unknown> = {
      status: "PUBLISHED",
    };

    if (type) {
      where.type = type;
    }

    if (genre) {
      where.genres = {
        some: {
          genre: {
            slug: genre,
          },
        },
      };
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    const [contents, total] = await Promise.all([
      prisma.content.findMany({
        where,
        include: {
          genres: {
            include: {
              genre: true,
            },
          },
          seasons: {
            include: {
              _count: {
                select: { episodes: true },
              },
            },
          },
          _count: {
            select: {
              episodes: true,
            },
          },
        },
        orderBy: {
          [sort]: order,
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.content.count({ where }),
    ]);

    // Transform the response
    const transformedContents = contents.map((content: typeof contents[number]) => ({
      ...content,
      genres: content.genres.map((cg: typeof content.genres[number]) => cg.genre),
      episodeCount: content._count.episodes,
      seasonCount: content.seasons.length,
    }));

    return NextResponse.json({
      success: true,
      data: {
        items: transformedContents,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}
