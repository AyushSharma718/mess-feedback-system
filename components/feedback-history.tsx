"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Search, Calendar, User } from "lucide-react"
import type { Feedback } from "@/lib/supabase"

export default function FeedbackHistory() {
  const [feedbackHistory, setFeedbackHistory] = useState<Feedback[]>([])
  const [filteredFeedback, setFilteredFeedback] = useState<Feedback[]>([])
  const [searchStudentId, setSearchStudentId] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeedbackHistory()
  }, [])

  useEffect(() => {
    if (searchStudentId) {
      const filtered = feedbackHistory.filter((feedback) =>
        feedback.student_id.toLowerCase().includes(searchStudentId.toLowerCase()),
      )
      setFilteredFeedback(filtered)
    } else {
      setFilteredFeedback(feedbackHistory)
    }
  }, [searchStudentId, feedbackHistory])

  const fetchFeedbackHistory = async () => {
    try {
      const response = await fetch("/api/feedback?limit=100")

      if (!response.ok) {
        console.error("Failed to fetch feedback history:", response.status)
        setLoading(false)
        return
      }

      const result = await response.json()

      if (result.success) {
        setFeedbackHistory(result.data)
        setFilteredFeedback(result.data)
      }
      setLoading(false)
    } catch (error) {
      console.error("Error fetching feedback history:", error)
      setLoading(false)
    }
  }

  const searchByStudentId = async () => {
    if (!searchStudentId.trim()) {
      setFilteredFeedback(feedbackHistory)
      return
    }

    try {
      const response = await fetch(`/api/feedback?student_id=${searchStudentId}&limit=100`)

      if (!response.ok) {
        console.error("Failed to search feedback:", response.status)
        return
      }

      const result = await response.json()

      if (result.success) {
        setFilteredFeedback(result.data)
      }
    } catch (error) {
      console.error("Error searching feedback:", error)
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "text-green-600"
    if (rating >= 3) return "text-yellow-600"
    return "text-red-600"
  }

  const getMealTypeColor = (mealType: string) => {
    switch (mealType.toLowerCase()) {
      case "breakfast":
        return "bg-orange-100 text-orange-800"
      case "lunch":
        return "bg-blue-100 text-blue-800"
      case "dinner":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center">Loading feedback history...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Feedback History
          </CardTitle>
          <CardDescription>View all submitted feedback and search by student ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <Label htmlFor="search">Search by Student ID</Label>
              <Input
                id="search"
                placeholder="Enter student ID (e.g., ST001)"
                value={searchStudentId}
                onChange={(e) => setSearchStudentId(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={searchByStudentId} className="flex items-center">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{filteredFeedback.length} Feedback Records</h3>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchStudentId("")
                  setFilteredFeedback(feedbackHistory)
                }}
              >
                Clear Filter
              </Button>
            </div>

            {filteredFeedback.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No feedback found. Try adjusting your search criteria.
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredFeedback.map((feedback) => (
                  <div key={feedback.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline" className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {feedback.student_id}
                        </Badge>
                        <Badge className={getMealTypeColor(feedback.meal_type)}>
                          {feedback.meal_type.charAt(0).toUpperCase() + feedback.meal_type.slice(1)}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          <span className={`font-semibold ${getRatingColor(feedback.rating)}`}>{feedback.rating}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < feedback.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">{new Date(feedback.created_at).toLocaleString()}</div>
                    </div>

                    <div className="bg-gray-50 rounded p-3">
                      <p className="text-gray-700 text-sm leading-relaxed">"{feedback.feedback_text}"</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
