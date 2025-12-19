import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/content/[id] - Get single content with full details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const content = await prisma.content.findUnique({
      where: { id },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        seasons: {
          orderBy: { seasonNumber: "asc" },
          include: {
            episodes: {
              orderBy: { episodeNumber: "asc" },
              include: {
                subtitles: true,
                videoQualities: true,
              },
            },
          },
        },
        episodes: {
          where: { seasonId: null }, // Direct episodes for movies
          include: {
            subtitles: true,
            videoQualities: true,
          },
        },
        castMembers: {
          include: {
            cast: true,
          },
        },
      },
    });

    if (!content) {
      return NextResponse.json(
        { success: false, error: "Content not found" },
        { status: 404 }
      );
    }

    // Increment view count
    await prisma.content.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    // Transform the response
    const transformedContent = {
      ...content,
      genres: content.genres.map((cg: typeof content.genres[number]) => cg.genre),
      cast: content.castMembers.map((cm: typeof content.castMembers[number]) => ({
        ...cm.cast,
        role: cm.role,
        character: cm.character,
      })),
    };

    return NextResponse.json({
      success: true,
      data: transformedContent,
    });
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}
