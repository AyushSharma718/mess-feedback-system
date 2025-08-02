"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Clock, CheckCircle, User, Calendar, Filter } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Issue } from "@/lib/supabase"

export default function AdminIssueManagement() {
  const [issues, setIssues] = useState<Issue[]>([])
  const [filteredIssues, setFilteredIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const { toast } = useToast()

  useEffect(() => {
    fetchIssues()
  }, [])

  useEffect(() => {
    filterIssues()
  }, [issues, statusFilter, priorityFilter])

  const fetchIssues = async () => {
    try {
      const response = await fetch("/api/issues?limit=100")
      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          setIssues(result.data)
        }
      }
      setLoading(false)
    } catch (error) {
      console.error("Error fetching issues:", error)
      setLoading(false)
    }
  }

  const filterIssues = () => {
    let filtered = issues

    if (statusFilter !== "all") {
      filtered = filtered.filter((issue) => issue.status === statusFilter)
    }

    if (priorityFilter !== "all") {
      filtered = filtered.filter((issue) => issue.priority === priorityFilter)
    }

    setFilteredIssues(filtered)
  }

  const updateIssueStatus = async (issueId: number, newStatus: string) => {
    try {
      const response = await fetch(`/api/issues/${issueId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          setIssues((prev) =>
            prev.map((issue) =>
              issue.id === issueId
                ? {
                    ...issue,
                    status: newStatus,
                    resolved_at: newStatus === "resolved" ? new Date().toISOString() : null,
                  }
                : issue,
            ),
          )
          toast({
            title: "Status Updated",
            description: `Issue status changed to ${newStatus}`,
          })
        }
      }
    } catch (error) {
      console.error("Error updating issue status:", error)
      toast({
        title: "Error",
        description: "Failed to update issue status",
        variant: "destructive",
      })
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getIssueTypeIcon = (type: string) => {
    switch (type) {
      case "food-quality":
        return "🍽️"
      case "hygiene":
        return "🧼"
      case "service":
        return "👥"
      case "facility":
        return "🏢"
      default:
        return "❓"
    }
  }

  const openIssues = filteredIssues.filter((issue) => issue.status === "open")
  const inProgressIssues = filteredIssues.filter((issue) => issue.status === "in-progress")
  const resolvedIssues = filteredIssues.filter((issue) => issue.status === "resolved")

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">Loading issues...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Issues</p>
                <p className="text-2xl font-bold">{issues.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Open</p>
                <p className="text-2xl font-bold text-red-600">{openIssues.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">{inProgressIssues.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600">{resolvedIssues.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filter Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues List */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Issues ({filteredIssues.length})</TabsTrigger>
          <TabsTrigger value="open">Open ({openIssues.length})</TabsTrigger>
          <TabsTrigger value="progress">In Progress ({inProgressIssues.length})</TabsTrigger>
          <TabsTrigger value="resolved">Resolved ({resolvedIssues.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <IssuesList issues={filteredIssues} onStatusUpdate={updateIssueStatus} />
        </TabsContent>
        <TabsContent value="open">
          <IssuesList issues={openIssues} onStatusUpdate={updateIssueStatus} />
        </TabsContent>
        <TabsContent value="progress">
          <IssuesList issues={inProgressIssues} onStatusUpdate={updateIssueStatus} />
        </TabsContent>
        <TabsContent value="resolved">
          <IssuesList issues={resolvedIssues} onStatusUpdate={updateIssueStatus} />
        </TabsContent>
      </Tabs>
    </div>
  )

  function IssuesList({
    issues,
    onStatusUpdate,
  }: { issues: Issue[]; onStatusUpdate: (id: number, status: string) => void }) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Issue Details</CardTitle>
          <CardDescription>Manage and resolve reported issues</CardDescription>
        </CardHeader>
        <CardContent>
          {issues.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No issues found matching the current filters.</div>
          ) : (
            <div className="space-y-4">
              {issues.map((issue) => (
                <div key={issue.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="text-2xl">{getIssueTypeIcon(issue.issue_type)}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            {issue.student_id}
                          </Badge>
                          <Badge className={getPriorityColor(issue.priority)}>{issue.priority.toUpperCase()}</Badge>
                          <Badge className={getStatusColor(issue.status)}>
                            {issue.status.replace("-", " ").toUpperCase()}
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-lg mb-2">
                          {issue.issue_type.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())} Issue
                        </h4>
                        <p className="text-gray-700 mb-3">{issue.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          Reported: {new Date(issue.created_at).toLocaleString()}
                          {issue.resolved_at && (
                            <>
                              {" • "}
                              <CheckCircle className="h-4 w-4 mr-1 ml-2" />
                              Resolved: {new Date(issue.resolved_at).toLocaleString()}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {issue.status !== "resolved" && (
                    <div className="flex gap-2 pt-2 border-t">
                      {issue.status === "open" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onStatusUpdate(issue.id, "in-progress")}
                          className="text-yellow-600 border-yellow-200 hover:bg-yellow-50"
                        >
                          Start Working
                        </Button>
                      )}
                      <Button
                        size="sm"
                        onClick={() => onStatusUpdate(issue.id, "resolved")}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        Mark Resolved
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }
}
