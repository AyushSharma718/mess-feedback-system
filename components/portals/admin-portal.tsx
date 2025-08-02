"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, AlertTriangle, History, LogOut, Shield, Activity } from "lucide-react"
import ManagementDashboard from "@/components/management-dashboard"
import AdminIssueManagement from "@/components/admin-issue-management"
import AdminFeedbackHistory from "@/components/admin-feedback-history"
import NotificationSystem from "@/components/real-time/notification-system"
import LiveActivityFeed from "@/components/real-time/live-activity-feed"
import SystemStatus from "@/components/real-time/system-status"
import SatisfactionMeter from "@/components/real-time/satisfaction-meter"
import { ThemeToggle } from "@/components/theme/theme-toggle"

interface AdminPortalProps {
  onLogout: () => void
}

export default function AdminPortal({ onLogout }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-red-500 dark:bg-red-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Portal</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">MessMate Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationSystem />
              <ThemeToggle />
              <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                <Shield className="h-3 w-3 mr-1" />
                Admin Access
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Monitor feedback, manage issues, and improve mess operations
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[600px] dark:bg-gray-800">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="realtime" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <Activity className="h-4 w-4" />
              Live Monitor
            </TabsTrigger>
            <TabsTrigger value="issues" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <AlertTriangle className="h-4 w-4" />
              Issue Management
            </TabsTrigger>
            <TabsTrigger value="feedback" className="flex items-center gap-2 dark:data-[state=active]:bg-gray-700">
              <History className="h-4 w-4" />
              All Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <ManagementDashboard />
          </TabsContent>

          <TabsContent value="realtime" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SatisfactionMeter />
              <SystemStatus />
            </div>
            <LiveActivityFeed />
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            <AdminIssueManagement />
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6">
            <AdminFeedbackHistory />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
