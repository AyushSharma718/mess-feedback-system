"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, Clock, Bug, Utensils, Users } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function IssueReporting() {
  const [issueType, setIssueType] = useState("")
  const [priority, setPriority] = useState("")
  const [description, setDescription] = useState("")
  const [studentId, setStudentId] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!issueType || !priority || !description || !studentId) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/issues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: studentId,
          issue_type: issueType,
          priority,
          description,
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
          title: "Issue Reported!",
          description: "We'll address this issue as soon as possible.",
        })

        // Reset form after 3 seconds
        setTimeout(() => {
          setSubmitted(false)
          setIssueType("")
          setPriority("")
          setDescription("")
          setStudentId("")
        }, 3000)
      } else {
        throw new Error(result.error || "Failed to report issue")
      }
    } catch (error) {
      console.error("Error reporting issue:", error)
      toast({
        title: "Error",
        description: "Failed to report issue. Please try again.",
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
            <h3 className="text-2xl font-bold text-green-700">Issue Reported!</h3>
            <p className="text-gray-600">Thank you for reporting this issue. Our team will investigate.</p>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Ticket ID: #ISS{Math.floor(Math.random() * 10000)}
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
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm font-medium">Open Issues</p>
                <p className="text-lg font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium">Avg. Resolution</p>
                <p className="text-lg font-bold">2.5 hrs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Resolved Today</p>
                <p className="text-lg font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Report an Issue</CardTitle>
          <CardDescription>Help us identify and resolve problems quickly</CardDescription>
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
                <Label htmlFor="issue-type">Issue Type *</Label>
                <Select value={issueType} onValueChange={setIssueType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="food-quality">
                      <div className="flex items-center">
                        <Utensils className="h-4 w-4 mr-2" />
                        Food Quality
                      </div>
                    </SelectItem>
                    <SelectItem value="hygiene">
                      <div className="flex items-center">
                        <Bug className="h-4 w-4 mr-2" />
                        Hygiene/Cleanliness
                      </div>
                    </SelectItem>
                    <SelectItem value="service">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Service Issue
                      </div>
                    </SelectItem>
                    <SelectItem value="facility">Facility Problem</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority Level *</Label>
              <Select value={priority} onValueChange={setPriority} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Low
                    </Badge>
                  </SelectItem>
                  <SelectItem value="medium">
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      Medium
                    </Badge>
                  </SelectItem>
                  <SelectItem value="high">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      High
                    </Badge>
                  </SelectItem>
                  <SelectItem value="urgent">
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      Urgent
                    </Badge>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Issue Description *</Label>
              <Textarea
                id="description"
                placeholder="Please describe the issue in detail - what happened, when, where, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                required
              />
            </div>

            <Button type="submit" className="w-full bg-red-500 hover:bg-red-600">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Report Issue
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
