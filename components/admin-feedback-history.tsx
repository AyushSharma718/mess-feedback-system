"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Calendar, User, Filter, Download } from "lucide-react"
import type { Feedback } from "@/lib/supabase"

export default function AdminFeedbackHistory() {
  const [feedbackHistory, setFeedbackHistory] = useState<Feedback[]>([])
  const [filteredFeedback, setFilteredFeedback] = useState<Feedback[]>([])
  const [searchStudentId, setSearchStudentId] = useState("")
  const [mealTypeFilter, setMealTypeFilter] = useState("all")
  const [ratingFilter, setRatingFilter] = useState("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeedbackHistory()
  }, [])

  useEffect(() => {
    filterFeedback()
  }, [feedbackHistory, searchStudentId, mealTypeFilter, ratingFilter])

  const fetchFeedbackHistory = async () => {
    try {
      const response = await fetch("/api/feedback?limit=200")
      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          setFeedbackHistory(result.data)
        }
      }
      setLoading(false)
    } catch (error) {
      console.error("Error fetching feedback history:", error)
      setLoading(false)
    }
  }

  const filterFeedback = () => {
    let filtered = feedbackHistory

    if (searchStudentId) {
      filtered = filtered.filter((feedback) =>
        feedback.student_id.toLowerCase().includes(searchStudentId.toLowerCase()),
      )
    }

    if (mealTypeFilter !== "all") {
      filtered = filtered.filter((feedback) => feedback.meal_type === mealTypeFilter)
    }

    if (ratingFilter !== "all") {
      const rating = Number.parseInt(ratingFilter)
      filtered = filtered.filter((feedback) => feedback.rating === rating)
    }

    setFilteredFeedback(filtered)
  }

  const exportToCSV = () => {
    const headers = ["ID", "Student ID", "Meal Type", "Rating", "Feedback", "Date"]
    const csvContent = [
      headers.join(","),
      ...filteredFeedback.map((feedback) =>
        [
          feedback.id,
          feedback.student_id,
          feedback.meal_type,
          feedback.rating,
          `"${feedback.feedback_text.replace(/"/g, '""')}"`,
          new Date(feedback.created_at).toLocaleDateString(),
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `feedback-export-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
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

  const getAverageRating = () => {
    if (filteredFeedback.length === 0) return 0
    const sum = filteredFeedback.reduce((acc, feedback) => acc + feedback.rating, 0)
    return (sum / filteredFeedback.length).toFixed(1)
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">Loading feedback history...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Feedback</p>
              <p className="text-2xl font-bold">{filteredFeedback.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold">{getAverageRating()}/5</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Positive Reviews</p>
              <p className="text-2xl font-bold text-green-600">
                {filteredFeedback.filter((f) => f.rating >= 4).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Needs Attention</p>
              <p className="text-2xl font-bold text-red-600">{filteredFeedback.filter((f) => f.rating <= 2).length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter & Search
            </div>
            <Button onClick={exportToCSV} variant="outline" className="flex items-center bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search Student ID</Label>
              <Input
                id="search"
                placeholder="Enter student ID"
                value={searchStudentId}
                onChange={(e) => setSearchStudentId(e.target.value)}
              />
            </div>
            <div>
              <Label>Meal Type</Label>
              <Select value={mealTypeFilter} onValueChange={setMealTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All meals" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Meals</SelectItem>
                  <SelectItem value="breakfast">Breakfast</SelectItem>
                  <SelectItem value="lunch">Lunch</SelectItem>
                  <SelectItem value="dinner">Dinner</SelectItem>
                  <SelectItem value="snacks">Snacks</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Rating</Label>
              <Select value={ratingFilter} onValueChange={setRatingFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All ratings" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchStudentId("")
                  setMealTypeFilter("all")
                  setRatingFilter("all")
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feedback List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            All Feedback History
          </CardTitle>
          <CardDescription>Comprehensive view of all student feedback with advanced filtering</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredFeedback.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No feedback found matching the current filters.</div>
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
        </CardContent>
      </Card>
    </div>
  )
}
