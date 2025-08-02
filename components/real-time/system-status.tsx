"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wifi, Database, Server, Users, Activity } from "lucide-react"

interface SystemMetrics {
  onlineUsers: number
  dbStatus: "connected" | "slow" | "disconnected"
  serverLoad: number
  responseTime: number
  uptime: string
}

export default function SystemStatus() {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    onlineUsers: 0,
    dbStatus: "connected",
    serverLoad: 0,
    responseTime: 0,
    uptime: "0h 0m",
  })

  useEffect(() => {
    const updateMetrics = () => {
      setMetrics({
        onlineUsers: Math.floor(Math.random() * 50) + 20,
        dbStatus: Math.random() > 0.1 ? "connected" : Math.random() > 0.5 ? "slow" : "disconnected",
        serverLoad: Math.floor(Math.random() * 30) + 10,
        responseTime: Math.floor(Math.random() * 100) + 50,
        uptime: `${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`,
      })
    }

    updateMetrics()
    const interval = setInterval(updateMetrics, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "slow":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "disconnected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
    }
  }

  const getLoadColor = (load: number) => {
    if (load < 20) return "text-green-600 dark:text-green-400"
    if (load < 40) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  return (
    <Card className="dark:bg-gray-800 dark:border-gray-700">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium dark:text-white">System Status</span>
            </div>
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Online
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-500" />
                <span className="dark:text-gray-300">Online Users</span>
              </div>
              <span className="font-medium dark:text-white">{metrics.onlineUsers}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database className="h-4 w-4 text-purple-500" />
                <span className="dark:text-gray-300">Database</span>
              </div>
              <Badge variant="secondary" className={getStatusColor(metrics.dbStatus)}>
                {metrics.dbStatus}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Server className="h-4 w-4 text-orange-500" />
                <span className="dark:text-gray-300">Server Load</span>
              </div>
              <span className={`font-medium ${getLoadColor(metrics.serverLoad)}`}>{metrics.serverLoad}%</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wifi className="h-4 w-4 text-green-500" />
                <span className="dark:text-gray-300">Response</span>
              </div>
              <span className="font-medium dark:text-white">{metrics.responseTime}ms</span>
            </div>
          </div>

          <div className="pt-2 border-t dark:border-gray-700">
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Uptime: {metrics.uptime}</span>
              <span>Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
