"use client"

import { useState } from "react"
import { ThemeProvider } from "@/components/theme/theme-provider"
import RoleSelector from "@/components/auth/role-selector"
import StudentPortal from "@/components/portals/student-portal"
import AdminPortal from "@/components/portals/admin-portal"

export default function MessFeedbackSystem() {
  const [userRole, setUserRole] = useState<"student" | "admin" | null>(null)

  const handleRoleSelect = (role: "student" | "admin") => {
    setUserRole(role)
  }

  const handleLogout = () => {
    setUserRole(null)
  }

  return (
    <ThemeProvider defaultTheme="system" storageKey="messmate-ui-theme">
      {!userRole && <RoleSelector onRoleSelect={handleRoleSelect} />}
      {userRole === "student" && <StudentPortal onLogout={handleLogout} />}
      {userRole === "admin" && <AdminPortal onLogout={handleLogout} />}
    </ThemeProvider>
  )
}
