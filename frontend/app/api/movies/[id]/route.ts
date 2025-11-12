import { NextRequest, NextResponse } from 'next/server'

const API_URL = 'http://localhost:3001/movies'

// GET - Fetch a single movie
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const res = await fetch(`${API_URL}/${params.id}`, {
      cache: 'no-store',
    })
    
    if (!res.ok) {
      return NextResponse.json({ error: 'Movie not found' }, { status: 404 })
    }
    
    const movie = await res.json()
    return NextResponse.json(movie)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PUT - Update a movie
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const res = await fetch(`${API_URL}/${params.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to update movie' }, { status: 500 })
    }
    
    const movie = await res.json()
    return NextResponse.json(movie)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE - Delete a movie
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const res = await fetch(`${API_URL}/${params.id}`, {
      method: 'DELETE',
    })
    
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to delete movie' }, { status: 500 })
    }
    
    return NextResponse.json({ message: 'Movie deleted successfully' })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

