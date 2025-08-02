import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET(request: NextRequest) {
  try {
    // Get feedback analytics
    const { data: feedbackData, error: feedbackError } = await supabase
      .from("feedback")
      .select("rating, meal_type, created_at")

    if (feedbackError) {
      console.error("Feedback analytics error:", feedbackError)
      return NextResponse.json({ error: "Failed to fetch feedback analytics" }, { status: 500 })
    }

    // Get issues analytics
    const { data: issuesData, error: issuesError } = await supabase
      .from("issues")
      .select("issue_type, priority, status, created_at")

    if (issuesError) {
      console.error("Issues analytics error:", issuesError)
      return NextResponse.json({ error: "Failed to fetch issues analytics" }, { status: 500 })
    }

    // Calculate analytics
    const totalFeedback = feedbackData.length
    const averageRating =
      totalFeedback > 0 ? (feedbackData.reduce((sum, f) => sum + f.rating, 0) / totalFeedback).toFixed(1) : 0

    // Today's feedback
    const today = new Date().toISOString().split("T")[0]
    const todaysFeedback = feedbackData.filter((f) => f.created_at.startsWith(today)).length

    // Meal type breakdown
    const mealBreakdown = feedbackData.reduce(
      (acc, f) => {
        if (!acc[f.meal_type]) {
          acc[f.meal_type] = { total: 0, sum: 0 }
        }
        acc[f.meal_type].total++
        acc[f.meal_type].sum += f.rating
        return acc
      },
      {} as Record<string, { total: number; sum: number }>,
    )

    const mealRatings = Object.entries(mealBreakdown).map(([meal, data]) => ({
      meal,
      average: (data.sum / data.total).toFixed(1),
      count: data.total,
    }))

    // Issues breakdown
    const openIssues = issuesData.filter((i) => i.status === "open").length
    const resolvedToday = issuesData.filter((i) => i.resolved_at && i.resolved_at.startsWith(today)).length

    const issuesByType = issuesData.reduce(
      (acc, issue) => {
        acc[issue.issue_type] = (acc[issue.issue_type] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const analytics = {
      feedback: {
        total: totalFeedback,
        average_rating: Number.parseFloat(averageRating),
        todays_count: todaysFeedback,
        meal_ratings: mealRatings,
        satisfaction_percentage: Math.round((Number.parseFloat(averageRating) / 5) * 100),
      },
      issues: {
        total: issuesData.length,
        open: openIssues,
        resolved_today: resolvedToday,
        by_type: issuesByType,
      },
    }

    return NextResponse.json({ success: true, data: analytics })
  } catch (error) {
    console.error("Analytics API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
