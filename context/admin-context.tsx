"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "@/context/auth-context"

type AdminContextType = {
    isAdmin: boolean
    isEditMode: boolean
    toggleEditMode: () => void
    isLoading: boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
    const auth = useAuth()
    const [isAdmin, setIsAdmin] = useState(false)
    const [isEditMode, setIsEditMode] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (auth.isLoading) return
        let active = true
        queueMicrotask(() => {
            if (!active) return
            if (!auth.user) {
                setIsAdmin(false)
                setIsLoading(false)
                return
            }

            const role = auth.profile?.role
            const adminVal = Boolean(role === "admin" || role === "super_admin")
            setIsAdmin(adminVal)
            setIsLoading(false)
        })
        return () => { active = false }
    }, [auth.user, auth.profile, auth.isLoading])

    const toggleEditMode = () => {
        if (isAdmin) {
            setIsEditMode((prev) => !prev)
        }
    }

    return (
        <AdminContext.Provider value={{ isAdmin, isEditMode, toggleEditMode, isLoading }}>
            {children}
        </AdminContext.Provider>
    )
}

export function useAdmin() {
    const context = useContext(AdminContext)
    if (context === undefined) {
        throw new Error("useAdmin must be used within an AdminProvider")
    }
    return context
}
