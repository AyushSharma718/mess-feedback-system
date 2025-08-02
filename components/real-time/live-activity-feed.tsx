"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, AlertTriangle, CheckCircle, MessageSquare, Clock } from "lucide-react"

interface Activity {
  id: string
  type: "feedback" | "issue" | "resolved" | "comment"
  user: string
  action: string
  details: string
  timestamp: Date
  rating?: number
}

export default function LiveActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([])

  useEffect(() => {
    // Simulate real-time activities
    const interval = setInterval(() => {
      const activityTypes = [
        {
          type: "feedback" as const,
          user: `ST${Math.floor(Math.random() * 999)
            .toString()
            .padStart(3, "0")}`,
          action: "submitted feedback",
          details: `Rated ${Math.floor(Math.random() * 2) + 4} stars for lunch`,
          rating: Math.floor(Math.random() * 2) + 4,
        },
        {
          type: "issue" as const,
          user: `ST${Math.floor(Math.random() * 999)
            .toString()
            .padStart(3, "0")}`,
          action: "reported an issue",
          details: "Food quality concern in dining hall",
        },
        {
          type: "resolved" as const,
          user: "Admin",
          action: "resolved issue",
          details: "Hygiene issue has been fixed",
        },
        {
          type: "comment" as const,
          user: `ST${Math.floor(Math.random() * 999)
            .toString()
            .padStart(3, "0")}`,
          action: "left a comment",
          details: "Great improvement in food quality!",
        },
      ]

      const randomActivity = activityTypes[Math.floor(Math.random() * activityTypes.length)]
      const newActivity: Activity = {
        id: Date.now().toString(),
        ...randomActivity,
        timestamp: new Date(),
      }

      setActivities((prev) => [newActivity, ...prev.slice(0, 9)])
    }, 8000) // New activity every 8 seconds

    return () => clearInterval(interval)
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "feedback":
        return <Star className="h-4 w-4 text-yellow-500" />
      case "issue":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "comment":
        return <MessageSquare className="h-4 w-4 text-blue-500" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "feedback":
        return "bg-yellow-100 text-yellow-800"
      case "issue":
        return "bg-orange-100 text-orange-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "comment":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000)
    if (seconds < 60) return "just now"
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  return (
    <Card className="h-96">
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Live Activity
          </div>
        </CardTitle>
        <CardDescription>Real-time updates from the mess system</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-80 overflow-y-auto">
          {activities.length === 0 ? (
            <div className="p-4 text-center text-gray-500">Waiting for activity...</div>
          ) : (
            activities.map((activity, index) => (
              <div
                key={activity.id}
                className={`p-4 border-b hover:bg-gray-50 transition-all duration-300 ${
                  index === 0 ? "animate-fade-in" : ""
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                      {activity.user.startsWith("ST") ? activity.user.slice(-2) : "AD"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      {getActivityIcon(activity.type)}
                      <span className="font-medium text-sm">{activity.user}</span>
                      <span className="text-sm text-gray-600">{activity.action}</span>
                      {activity.rating && (
                        <div className="flex items-center">
                          {[...Array(activity.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{activity.details}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className={getActivityColor(activity.type)}>
                        {activity.type}
                      </Badge>
                      <span className="text-xs text-gray-500">{timeAgo(activity.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
