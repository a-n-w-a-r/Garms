"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"

const AuthPage = () => {
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ message, setMessage ] = useState("")
    const [ errorMesaage, setErrorMessage ] = useState("")
    const router = useRouter()

    const handleSignUp = async () => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        })
        if (error) {
            setErrorMessage(error.message)
            return
        } 
        
        setMessage("Sign up successful! check your email to verify.")
        // setTimeout(() => router.push("/dashboard"), 1000)
        router.push("/verify-email")
    }

    const handleSignIn = async () => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })
        if (error) {
            setErrorMessage(error.message)
            return
        } 

        const userId = data?.user?.id

        if (userId) {
            const { error: profileError } = await supabase
            .from("profiles")
            .insert([
                {
                    id: userId,
                    username: email.split("@")[0],
                },
            ])

            if (profileError) {
                setMessage("Signed up, but error creating profile: " + profileError.message)
                return
            }
        }

        setMessage("Signed in successfully!")
        router.push("/dashboard")
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
                    <h1 className="text-2xl font-bold mb-2">DailyGarms</h1>
                    <input
                    type ="email"
                    placeholder="Email"
                    value={email}
                    onChange={ (event) => setEmail(event.target.value)}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    
                    <input
                    type ="password"
                    placeholder="Password"
                    value={password}
                    onChange={ (event) => setPassword(event.target.value)}
                    className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <div className="flex gap-3 mb-4">
                        <button onClick={handleSignUp} className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-md transition">Sign Up</button>
                        <button onClick={handleSignIn} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md transition">Sign In</button>
                    </div>
                    {message && <p className="text-green-600">{ message }</p>}
                    {errorMesaage && <p className="text-red-600">{ errorMesaage }</p>}
                </div>
            </div>
        </>
    )
}

export default AuthPage