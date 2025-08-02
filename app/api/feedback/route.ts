import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { student_id, meal_type, rating, feedback_text } = body

    // Validate required fields
    if (!student_id || !meal_type || !rating || !feedback_text) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 },
      )
    }

    // Insert feedback into database
    const { data, error } = await supabase
      .from("feedback")
      .insert([
        {
          student_id,
          meal_type,
          rating: Number.parseInt(rating),
          feedback_text,
        },
      ])
      .select()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json(
        {
          success: false,
          error: "Failed to save feedback",
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: data[0],
      message: "Feedback submitted successfully",
    })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit") || "50"
    const student_id = searchParams.get("student_id")

    let query = supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(Number.parseInt(limit))

    // Filter by student ID if provided
    if (student_id) {
      query = query.eq("student_id", student_id)
    }

    const { data, error } = await query

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json(
        {
          success: false,
          error: "Failed to fetch feedback",
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: data || [],
    })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}
