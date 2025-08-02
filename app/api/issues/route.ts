import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { student_id, issue_type, priority, description } = body

    // Validate required fields
    if (!student_id || !issue_type || !priority || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Insert issue into database
    const { data, error } = await supabase
      .from("issues")
      .insert([
        {
          student_id,
          issue_type,
          priority,
          description,
          status: "open",
        },
      ])
      .select()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Failed to save issue" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      data: data[0],
      message: "Issue reported successfully",
    })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit") || "50"
    const status = searchParams.get("status")
    const student_id = searchParams.get("student_id")

    let query = supabase
      .from("issues")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(Number.parseInt(limit))

    // Filter by status if provided
    if (status) {
      query = query.eq("status", status)
    }

    // Filter by student ID if provided
    if (student_id) {
      query = query.eq("student_id", student_id)
    }

    const { data, error } = await query

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Failed to fetch issues" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
