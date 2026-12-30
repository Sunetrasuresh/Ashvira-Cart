import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Signup() {
  const BASE = import.meta.env.VITE_DJANGO_BASE_URL

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
  })

  const [msg, setMsg] = useState("")
  const [ok, setOk] = useState(false)
  const nav = useNavigate()

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg("")

    try {
      const res = await fetch(`${BASE}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        setOk(true)
        setMsg("Account created. Redirecting to login...")
        setTimeout(() => nav("/login"), 1200)
      } else {
        setOk(false)
        const text = data.username || data.password || JSON.stringify(data)
        setMsg(Array.isArray(text) ? text.join(" ") : String(text))
      }
    } catch (err) {
      console.error(err)
      setOk(false)
      setMsg("Signup failed")
    }
  }

  const inputClass =
    "mb-3 w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"

  return (
    <div className="mx-auto max-w-sm px-4 py-8">
      <Link
        to="/"
        className="mb-6 block text-center text-3xl font-bold text-gray-900"
      >
        Ashvira<span className="text-orange-500">Cart</span>
      </Link>

      <div className="rounded-lg border border-gray-300 bg-white p-6">
        <h1 className="mb-5 text-2xl font-semibold">Create account</h1>

        <form onSubmit={handleSubmit}>
          <label className="mb-1 block text-sm font-semibold">Username</label>

          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            className={inputClass}
          />

          <label className="mb-1 block text-sm font-semibold">Email</label>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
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

          <label className="mb-1 block text-sm font-semibold">
            Confirm password
          </label>

          <input
            name="password2"
            type="password"
            value={form.password2}
            onChange={handleChange}
            required
            className={inputClass}
          />

          <button className="mt-2 w-full rounded-full bg-yellow-400 py-2 font-medium hover:bg-yellow-500">
            Create your account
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

        <div className="mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-700 hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Signup
