import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const issueId = Number.parseInt(params.id)
    const body = await request.json()
    const { status } = body

    if (!status) {
      return NextResponse.json(
        {
          success: false,
          error: "Status is required",
        },
        { status: 400 },
      )
    }

    const updateData: any = { status }
    if (status === "resolved") {
      updateData.resolved_at = new Date().toISOString()
    }

    const { data, error } = await supabase.from("issues").update(updateData).eq("id", issueId).select()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json(
        {
          success: false,
          error: "Failed to update issue status",
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: data[0],
      message: "Issue status updated successfully",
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
