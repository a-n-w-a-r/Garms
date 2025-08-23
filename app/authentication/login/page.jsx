"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"

const AuthPage = () => {
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ message, setMessage ] = useState("")
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ storedUsername, setStoredUsername ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)
    const router = useRouter()

    useEffect( () => {
        const username = localStorage.getItem("username") || ""
        setStoredUsername(username)
    }, [])

    const clearMessages = () => {
        setMessage("")
        setErrorMessage("")
    }

    const handleSignUp = async () => {
        router.push(`/authentication/signup?email=${encodeURIComponent(email)}`)
    }

    const handleSignIn = async () => {
        
        if( !email || !password) {
            setErrorMessage("Please fill in all fields")
            return
        }

        setIsLoading(true)
        clearMessages()

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                setErrorMessage(error.message)
                return
            }

            const userId = data?.user?.id
            if (!userId) {
                setErrorMessage("Failed to get user ID")
                return
            }

            const { error: profileError } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .single()

            if (profileError && profileError.code === "PGRST116") {
                if (storedUsername) {
                    const { error: insertError } = await supabase
                        .from("profiles")
                        .insert([{
                            id: userId,
                            username: storedUsername
                        }])
                    
                        if (insertError) {
                        setErrorMessage("Error creating user profile")
                        return
                    }
                } 
            } else if (profileError) {
                setErrorMessage("Error accessing user profile")
            } 

            setMessage("Signed in successfully!")
            setTimeout( () => router.push("/dashboard"), 1000)

        } catch (error) {
            console.error("Unexpected error:", error)
            setErrorMessage("An unexpected error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
                    <h1 className="text-2xl font-bold mb-2">DailyGarms</h1>
                    <h2>Log in</h2>
                    <input
                    type ="email"
                    placeholder="Email"
                    value={email}
                    onChange={ (event) => setEmail(event.target.value)}
                    disabled={isLoading}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    
                    <input
                    type ="password"
                    placeholder="Password"
                    value={password}
                    onChange={ (event) => setPassword(event.target.value)}
                    disabled={isLoading}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <div className="flex gap-3 mb-4">
                        <button 
                        onClick={handleSignUp} 
                        disabled={isLoading}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-md transition"
                        >
                            Sign Up
                        </button>
                        
                        <button 
                        onClick={handleSignIn} 
                        disabled={isLoading} 
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md transition"
                        >
                            {isLoading ? "Signing In..." : "Sign In"}
                        </button>
                    </div>
                    {message && <p className="text-green-600">{ message }</p>}
                    {errorMessage && <p className="text-red-600">{ errorMessage }</p>}
                </div>
            </div>
        </>
    )
}

export default AuthPage