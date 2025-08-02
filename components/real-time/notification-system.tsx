"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, X, AlertTriangle, Star, CheckCircle, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Notification {
  id: string
  type: "feedback" | "issue" | "resolved" | "urgent"
  title: string
  message: string
  timestamp: Date
  read: boolean
}

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showNotifications, setShowNotifications] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate real-time notifications
    const interval = setInterval(() => {
      const notificationTypes = [
        {
          type: "feedback" as const,
          title: "New Feedback Received",
          message: "Student ST123 rated lunch 5 stars",
          icon: Star,
        },
        {
          type: "issue" as const,
          title: "New Issue Reported",
          message: "Food quality issue reported in dining hall",
          icon: AlertTriangle,
        },
        {
          type: "resolved" as const,
          title: "Issue Resolved",
          message: "Hygiene issue has been successfully resolved",
          icon: CheckCircle,
        },
        {
          type: "urgent" as const,
          title: "Urgent Issue",
          message: "High priority issue requires immediate attention",
          icon: AlertTriangle,
        },
      ]

      const randomNotification = notificationTypes[Math.floor(Math.random() * notificationTypes.length)]
      const newNotification: Notification = {
        id: Date.now().toString(),
        ...randomNotification,
        timestamp: new Date(),
        read: false,
      }

      setNotifications((prev) => [newNotification, ...prev.slice(0, 9)])

      // Show toast for urgent notifications
      if (randomNotification.type === "urgent") {
        toast({
          title: randomNotification.title,
          description: randomNotification.message,
          variant: "destructive",
        })
      }
    }, 15000) // New notification every 15 seconds

    return () => clearInterval(interval)
  }, [toast])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "feedback":
        return <Star className="h-4 w-4 text-yellow-500" />
      case "issue":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "urgent":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "feedback":
        return "border-l-yellow-500"
      case "issue":
        return "border-l-orange-500"
      case "resolved":
        return "border-l-green-500"
      case "urgent":
        return "border-l-red-500"
      default:
        return "border-l-gray-500"
    }
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative bg-transparent"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
            {unreadCount}
          </Badge>
        )}
      </Button>

      {showNotifications && (
        <Card className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto z-50 shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold dark:text-white">Notifications</h3>
            <div className="flex gap-2">
              {notifications.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearAll} className="dark:text-gray-300">
                  Clear All
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowNotifications(false)}
                className="dark:text-gray-300"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="max-h-80 overflow-y-auto custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">No notifications</div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-b dark:border-gray-700 border-l-4 ${getNotificationColor(notification.type)} ${
                    !notification.read ? "bg-blue-50 dark:bg-blue-900/20" : "bg-white dark:bg-gray-800"
                  } hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-3">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <p className="font-medium text-sm dark:text-white">{notification.title}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300">{notification.message}</p>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <Clock className="h-3 w-3 mr-1" />
                        {notification.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                    {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
