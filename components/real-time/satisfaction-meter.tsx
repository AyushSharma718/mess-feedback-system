"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import AnimatedCounter from "./animated-counter"

export default function SatisfactionMeter() {
  const [satisfaction, setSatisfaction] = useState(84)
  const [trend, setTrend] = useState<"up" | "down" | "stable">("up")
  const [previousValue, setPreviousValue] = useState(84)

  useEffect(() => {
    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 6) - 3 // -3 to +3
      const newValue = Math.max(0, Math.min(100, satisfaction + change))

      setPreviousValue(satisfaction)
      setSatisfaction(newValue)

      if (newValue > satisfaction) setTrend("up")
      else if (newValue < satisfaction) setTrend("down")
      else setTrend("stable")
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [satisfaction])

  const getSatisfactionColor = (value: number) => {
    if (value >= 80) return "text-green-600"
    if (value >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getSatisfactionBg = (value: number) => {
    if (value >= 80) return "bg-green-500"
    if (value >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-gray-500" />
    }
  }

  const getSatisfactionLabel = (value: number) => {
    if (value >= 90) return "Excellent"
    if (value >= 80) return "Very Good"
    if (value >= 70) return "Good"
    if (value >= 60) return "Fair"
    return "Needs Improvement"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Student Satisfaction</span>
          <div className="flex items-center space-x-1">
            {getTrendIcon()}
            <span className="text-sm text-gray-600">
              {trend === "up" ? "+" : trend === "down" ? "-" : ""}
              {Math.abs(satisfaction - previousValue)}%
            </span>
          </div>
        </CardTitle>
        <CardDescription>Real-time satisfaction based on recent feedback</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className={`text-4xl font-bold ${getSatisfactionColor(satisfaction)}`}>
            <AnimatedCounter end={satisfaction} suffix="%" />
          </div>
          <p className="text-sm text-gray-600 mt-1">{getSatisfactionLabel(satisfaction)}</p>
        </div>

        <div className="space-y-2">
          <Progress
            value={satisfaction}
            className="h-3"
            style={{
              background: `linear-gradient(to right, 
                ${satisfaction >= 20 ? "#ef4444" : "#f3f4f6"} 0%, 
                ${satisfaction >= 40 ? "#f59e0b" : "#f3f4f6"} 25%, 
                ${satisfaction >= 60 ? "#eab308" : "#f3f4f6"} 50%, 
                ${satisfaction >= 80 ? "#22c55e" : "#f3f4f6"} 75%, 
                ${satisfaction >= 90 ? "#16a34a" : "#f3f4f6"} 100%)`,
            }}
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Poor</span>
            <span>Fair</span>
            <span>Good</span>
            <span>Excellent</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-xs text-gray-500">Today</p>
            <p className="font-semibold">{satisfaction}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">This Week</p>
            <p className="font-semibold">{Math.floor(satisfaction * 0.95)}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">This Month</p>
            <p className="font-semibold">{Math.floor(satisfaction * 0.92)}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
