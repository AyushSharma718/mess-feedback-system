"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Users, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function StudentFeedback() {
  const [rating, setRating] = useState("")
  const [mealType, setMealType] = useState("")
  const [feedback, setFeedback] = useState("")
  const [studentId, setStudentId] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()
  const [stats, setStats] = useState({
    todaysFeedback: 0,
    averageRating: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/analytics")

        if (!response.ok) {
          console.error("Failed to fetch analytics:", response.status)
          return
        }

        const result = await response.json()
        if (result.success) {
          setStats({
            todaysFeedback: result.data.feedback.todays_count,
            averageRating: result.data.feedback.average_rating,
          })
        }
      } catch (error) {
        console.error("Error fetching stats:", error)
      }
    }

    fetchStats()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!rating || !mealType || !feedback || !studentId) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: studentId,
          meal_type: mealType,
          rating: Number.parseInt(rating),
          feedback_text: feedback,
        }),
      })

      // Check if response is ok before parsing JSON
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      if (result.success) {
        setSubmitted(true)
        toast({
          title: "Feedback Submitted!",
          description: "Thank you for helping us improve our service.",
        })

        // Reset form after 3 seconds
        setTimeout(() => {
          setSubmitted(false)
          setRating("")
          setMealType("")
          setFeedback("")
          setStudentId("")
        }, 3000)
      } else {
        throw new Error(result.error || "Failed to submit feedback")
      }
    } catch (error) {
      console.error("Error submitting feedback:", error)
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h3 className="text-2xl font-bold text-green-700">Thank You!</h3>
            <p className="text-gray-600">Your feedback has been submitted successfully.</p>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Feedback ID: #{Math.floor(Math.random() * 10000)}
            </Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Current Meal</p>
                <p className="text-lg font-bold">Lunch</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Today's Reviews</p>
                <p className="text-lg font-bold">{stats.todaysFeedback}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium">Average Rating</p>
                <p className="text-lg font-bold">{stats.averageRating}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Rate Your Meal Experience</CardTitle>
          <CardDescription>Your feedback helps us improve food quality and service</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="student-id">Student ID *</Label>
                <Input
                  id="student-id"
                  placeholder="Enter your student ID"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meal-type">Meal Type *</Label>
                <Select value={mealType} onValueChange={setMealType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select meal type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="dinner">Dinner</SelectItem>
                    <SelectItem value="snacks">Snacks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Overall Rating *</Label>
              <RadioGroup value={rating} onValueChange={setRating} className="flex space-x-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div key={star} className="flex items-center space-x-2">
                    <RadioGroupItem value={star.toString()} id={`rating-${star}`} />
                    <Label htmlFor={`rating-${star}`} className="flex items-center cursor-pointer">
                      {star} <Star className="h-4 w-4 ml-1 text-yellow-500" />
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="feedback">Your Feedback *</Label>
              <Textarea
                id="feedback"
                placeholder="Tell us about your experience - food quality, taste, service, cleanliness, etc."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={4}
                required
              />
            </div>

            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">
              Submit Feedback
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
