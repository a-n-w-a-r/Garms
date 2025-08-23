"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"

const DashboardPage = () => {
    const [ isLoading, setLoading ] = useState(true)
    const [ user, setUser ] = useState(null)
    const router = useRouter()

    const fetchUser = async () => {
        const { data: { session } } = await supabase.auth.getSession()

        if (!session) {
        // Not logged in, redirect to auth page
            router.push("/auth")
        } else {
            setUser(session.user)
            setLoading(false)
        }
    }

    useEffect( () => {
        fetchUser()
    },[router])

    if (isLoading) return <p>Loading...</p>

    return (
        <>
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h1 className="text-2xl font-bold mb-4">Welcome, {user.email}</h1>
                <p>This is your protected dashboard.</p>

                <button
                className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
                onClick={async () => {
                    await supabase.auth.signOut()
                    router.push("/authentication/login")
                }}
                >
                    Sign Out
                </button>
            </div>
        </>
    )
}

export default DashboardPage