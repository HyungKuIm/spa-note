import { useState } from "react"

type AuthUser = {
    name: string
    email: string
}



export const User = () =>
{

    const [user, setUser] = useState<AuthUser | null>(null)
    const handleLogin = () =>
    {
        setUser({
            name: 'damansa',
            email: 'damansa1@naver.com'
        })
    }

    const handleLogout = () =>
    {
        setUser(null)
    }

    return (
        <div>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleLogout}>Logout</button>
            <div>사용자 이름은 {user?.name}</div>
            <div>사용자 E-mail은 {user?.email}</div>
        </div>
    )
}