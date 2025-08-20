"use client"
import { useRouter } from "next/navigation"
const verifyEmail = () => {
    const router = useRouter()
    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Verification Email</h2>
                    <p className="text-gray-700 mb-4">Check your email to verify</p>

                    <button className="flex-1 w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md transition"
                    onClick={ () => router.push("/authentication")}>
                        Go to sign in
                    </button>
                </div>

                
                    
                
            </div>
        </>
    )
}

export default verifyEmail