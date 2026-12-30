import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { saveTokens } from "../utils/auth"
import { useCart } from "../context/CartContext"

function Login() {
  const BASE = import.meta.env.VITE_DJANGO_BASE_URL

  const [form, setForm] = useState({
    username: "",
    password: "",
  })

  const [msg, setMsg] = useState("")
  const [ok, setOk] = useState(false)

  const nav = useNavigate()
  const { fetchCart } = useCart()

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg("")

    try {
      const res = await fetch(`${BASE}/api/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        saveTokens(data)
        fetchCart()
        setOk(true)
        setMsg("Login successful!")
        setTimeout(() => nav("/"), 800)
      } else {
        setOk(false)
        setMsg(data.detail || "Invalid credentials")
      }
    } catch (err) {
      console.error(err)
      setOk(false)
      setMsg("Login failed")
    }
  }

  const inputClass =
    "mb-4 w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"

  return (
    <div className="mx-auto max-w-sm px-4 py-8">
      <Link
        to="/"
        className="mb-6 block text-center text-3xl font-bold text-gray-900"
      >
        Ashvira<span className="text-orange-500">Cart</span>
      </Link>

      <div className="rounded-lg border border-gray-300 bg-white p-6">
        <h1 className="mb-5 text-2xl font-semibold">Sign in</h1>

        <form onSubmit={handleSubmit}>
          <label className="mb-1 block text-sm font-semibold">Username</label>

          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            className={inputClass}
          />

          <label className="mb-1 block text-sm font-semibold">Password</label>

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            className={inputClass}
          />

          <button className="w-full rounded-full bg-yellow-400 py-2 font-medium hover:bg-yellow-500">
            Sign in
          </button>
        </form>

        {msg && (
          <div
            className={`mt-4 rounded p-3 text-sm ${
              ok ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {msg}
          </div>
        )}
      </div>

      <div className="my-4 text-center text-sm text-gray-500">
        New to Ashvira Cart?
      </div>

      <Link
        to="/signup"
        className="block rounded border border-gray-300 bg-white py-2 text-center text-sm hover:bg-gray-50"
      >
        Create your account
      </Link>
    </div>
  )
}

export default Login
