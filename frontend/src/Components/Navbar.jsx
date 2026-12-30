import { useState, useEffect } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import { clearTokens, getAccessToken, authFetch } from "../utils/auth.js"

function Navbar() {
  const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL
  const { cartItems } = useCart()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get("q") || "")

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const isLoggedIn = !!getAccessToken()
  const [username, setUsername] = useState("Profile")

  useEffect(() => {
    if (!isLoggedIn) {
      setUsername("Profile")
      return
    }

    const fetchUsername = async () => {
      try {
        const response = await authFetch(`${BASE_URL}/api/profile/`)

        if (!response.ok) {
          throw new Error("Failed to fetch username")
        }

        const data = await response.json()
        setUsername(data.username || "Profile")
      } catch (error) {
        console.error("Profile fetch error:", error)
      }
    }

    fetchUsername()
  }, [isLoggedIn])

  const handleLogout = () => {
    clearTokens()
    setUsername("Profile")
    navigate("/login")
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/")
  }

  const navItemClass =
    "flex flex-col justify-center rounded-lg border border-transparent px-3 py-2 text-white transition hover:border-orange-500 hover:bg-white/5"

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg">
      <nav className="flex min-h-19 flex-wrap items-center justify-between gap-4 bg-black px-4 py-3 md:px-8 lg:flex-nowrap">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-2xl font-extrabold tracking-wide text-orange-500 no-underline sm:text-3xl"
        >
          ASH<span className="text-white">VIRA</span>
        </Link>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          role="search"
          className="order-3 flex w-full overflow-hidden rounded-xl border-2 border-orange-500 bg-white transition focus-within:ring-4 focus-within:ring-orange-500/30 lg:order-0 lg:mx-8 lg:max-w-2xl lg:flex-1"
        >
          <input
            type="search"
            placeholder="Search for products..."
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 border-0 bg-white px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />

          <button
            type="submit"
            aria-label="Search"
            className="flex items-center justify-center bg-orange-500 px-5 text-black transition hover:bg-orange-600"
          >
            <i className="bi bi-search text-xl"></i>
          </button>
        </form>

        {/* Account actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          {!isLoggedIn ? (
            <>
              {/* Sign in */}
              <Link to="/login" className={navItemClass}>
                <span className="text-xs text-gray-400">Welcome!</span>
                <span className="text-sm font-bold">
                  <i className="bi bi-box-arrow-in-right mr-1 text-orange-500"></i>
                  Sign in
                </span>
              </Link>

              {/* Sign up */}
              <Link to="/signup" className={navItemClass}>
                <span className="text-xs text-gray-400">New here?</span>
                <span className="text-sm font-bold">
                  <i className="bi bi-person-plus mr-1 text-orange-500"></i>
                  Sign up
                </span>
              </Link>
            </>
          ) : (
            <>
              {/* Profile */}
              <Link to="/profile" className={navItemClass}>
                <span className="text-xs text-gray-400">Your account</span>
                <span className="flex items-center gap-1 text-sm font-bold">
                  <i className="bi bi-person-circle text-orange-500"></i>
                  {username}
                </span>
              </Link>

              {/* Logout */}
              <button onClick={handleLogout} className={navItemClass}>
                <span className="text-xs text-gray-400">Account</span>
                <span className="text-sm font-bold">
                  <i className="bi bi-box-arrow-right mr-1 text-orange-500"></i>
                  Logout
                </span>
              </button>
            </>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="relative flex items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-white no-underline transition hover:border-orange-500 hover:bg-white/5"
          >
            <div className="relative">
              <i className="bi bi-cart3 text-3xl text-orange-500"></i>
              <span className="absolute -right-2 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-black">
                {cartCount}
              </span>
            </div>
            <span className="hidden text-sm font-bold sm:block">Cart</span>
          </Link>
        </div>
      </nav>

      <div className="h-1 bg-orange-500"></div>
    </header>
  )
}

export default Navbar
