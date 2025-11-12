import { NextRequest, NextResponse } from "next/server";

const API_URL = "http://localhost:3001/movies";

// GET - Fetch all movies
export async function GET() {
  try {
    const res = await fetch(API_URL, {
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch movies" },
        { status: 500 }
      );
    }

    const movies = await res.json();
    return NextResponse.json(movies);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST - Create a new movie
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to create movie" },
        { status: 500 }
      );
    }

    const movie = await res.json();
    return NextResponse.json(movie, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
