"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter, useSearchParams } from "next/navigation"

const AuthPage = () => {
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ confirmPassword, setConfirmPassword ] = useState("")
    const [ message, setMessage ] = useState("")
    const [ errorMesaage, setErrorMessage ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)
    const router = useRouter()
    const searchParams = useSearchParams()

    useEffect(() => {
        const emailParam = searchParams.get("email")
        if (emailParam) setEmail(emailParam)
    }, [searchParams])

    const clearMessages = () => {
        setErrorMessage("")
        setMessage("")
    }

    const handleSignUp = async () => {
        if (!username || !password || !email || !confirmPassword) {
            setErrorMessage("Please fill in all fields")
            return
        }

        if (password !== confirmPassword) {
            setErrorMessage("Passwords do not match")
            setPassword("")
            setConfirmPassword("")
            return
        }

        setIsLoading(true)
        clearMessages()

        try {
            const { error } = await supabase.auth.signUp({
            email,
            password,
        })
        
        if (error) {
            setErrorMessage(error.message)
            return
        } 

        localStorage.setItem("username", username)
        setMessage("Sign up successful! check your email to verify.")
        setTimeout( () => router.push(`/authentication/verify-email?email=${encodeURIComponent(email)}`), 1000)
        } catch  (error) {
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
                    <h2>Sign up</h2>
                    <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={ (event) => setUsername(event.target.value)}
                    disabled={isLoading}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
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
                    <input
                    type ="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={ (event) => setConfirmPassword(event.target.value)}
                    disabled={isLoading}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <div className="flex gap-3 mb-4">
                        <button 
                        onClick={handleSignUp} 
                        disabled={isLoading}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-md transition"
                        >
                            {isLoading ? "Signing up..." : "Sign Up"}
                        </button>
                    </div>
                    {message && <p className="text-green-600">{ message }</p>}
                    {errorMesaage && <p className="text-red-600">{ errorMesaage }</p>}
                </div>
            </div>
        </>
    )
}

export default AuthPage