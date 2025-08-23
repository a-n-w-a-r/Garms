"use client"
import { supabase } from "@/lib/supabaseClient"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
const verifyEmail = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [ email, setEmail ] = useState("")
    const [ message, setMessage ] = useState("")
    const [ isSending, setIsSending ] = useState(false)
    const [ countdown, setCountdown ] = useState(0)

    useEffect( () => {
        const emailParam = searchParams.get("email")
        if (emailParam) setEmail(emailParam)
    }, [searchParams])

    useEffect( () => {
        if (countdown <= 0) return;
        const timer = setInterval( () => {
            setCountdown( (prev) => prev-1 )
        }, 1 * 1000)
        return () => clearInterval(timer)
    },[countdown])

    const resendEmail = async () => {
        if (!email) {
            setMessage("Please enter your email to resend verification.")
            return
        }

        setIsSending(true)

        const { error } = await supabase.auth.signInWithOtp({ email })
        if ( error ) {
            setMessage("Error sending email" + error.message)
        } else {
            setMessage("Verification email resent, Check your inbox.")
            setCountdown(30)
        }
        setIsSending(false)
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Verification Email</h2>
                    <p className="text-gray-700 mb-4">Check your email to verify</p>

                    <input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="w-full mb-4 p-2 border rounded"
                    />

                    <button 
                    onClick={resendEmail}
                    disabled={isSending || countdown > 0}
                    className={`w-full rounded-md transition mb-4 ${
                        isSending || countdown > 0 
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                    >
                        {countdown > 0 ? `Resend in ${countdown}s`
                        : isSending ? "Sending..."
                        : "Resend verification Email"
                        }
                    </button>
                    
                    {message && <p className="text-sm text-gray-700">{message}</p>}

                    <button 
                    className="flex-1 w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md transition"
                    onClick={ () => router.push("/authentication/login")}
                    >
                        Go to sign in
                    </button>
                </div>
            </div>
        </>
    )
}

export default verifyEmail