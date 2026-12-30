import { Navigate, Outlet, useLocation } from "react-router-dom"
import { getAccessToken } from "../utils/auth"

function PrivateRouter() {
  const location = useLocation()
  const isLoggedIn = !!getAccessToken()

  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default PrivateRouter
