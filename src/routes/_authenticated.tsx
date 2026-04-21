import { useAuth } from '@/app/providers/AuthProvider'
import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/_authenticated')({
    component: AuthenticatedLayout
})

function AuthenticatedLayout() {
    const { authData, initAuth } = useAuth()
    const navigate = useNavigate()
  
    useEffect(() => {
        if (initAuth && !authData) {
            navigate({ to: '/' })
        }
    }, [authData, initAuth, navigate])
  
    return <Outlet />
}
