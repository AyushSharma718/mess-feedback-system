"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, AlertTriangle, History, LogOut, User } from "lucide-react"
import StudentFeedback from "@/components/student-feedback"
import IssueReporting from "@/components/issue-reporting"
import FeedbackHistory from "@/components/feedback-history"
import SystemStatus from "@/components/real-time/system-status"
import AnimatedCounter from "@/components/real-time/animated-counter"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Card, CardContent } from "@/components/ui/card"

interface StudentPortalProps {
  onLogout: () => void
}

export default function StudentPortal({ onLogout }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState("feedback")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500 dark:bg-blue-600 p-2 rounded-lg">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Student Portal</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">MessMate Feedback System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                <User className="h-3 w-3 mr-1" />
                Student Access
              </Badge>
              <Button variant="outline" onClick={onLogout} className="flex items-center bg-transparent">
                <LogOut className="h-4 w-4 mr-2" />
                Switch Role
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <SystemStatus />
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2 dark:text-white">Today's Feedback</h3>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    <AnimatedCounter end={47} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">submissions received</p>
                </div>
              </CardContent>
            </Card>
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2 dark:text-white">Average Rating</h3>
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                    <AnimatedCounter end={4.2} suffix="/5" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">current satisfaction</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome, Student!</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Share your dining experience and help us improve our service
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px] dark:bg-gray-800">
            <TabsTrigger value="feedback" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <Star className="h-4 w-4" />
              Rate Meal
            </TabsTrigger>
            <TabsTrigger value="issues" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <AlertTriangle className="h-4 w-4" />
              Report Issue
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <History className="h-4 w-4" />
              My History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feedback" className="space-y-6">
            <StudentFeedback />
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            <IssueReporting />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <FeedbackHistory />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
