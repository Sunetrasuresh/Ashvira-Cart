import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { authFetch } from "../utils/auth"
import { useCart } from "../context/CartContext"
import { money } from "../utils/product"

function CheckoutPage() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    payment_method: "COD",
  })

  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const nav = useNavigate()
  const { cartItems, total, clearCart } = useCart()
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      const res = await authFetch(`${BASEURL}/api/orders/create/`, {
        method: "POST",
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        clearCart()
        alert("Order placed successfully!")
        nav("/")
      } else {
        setError(data.error || "Order failed")
      }
    } catch (err) {
      console.error("Checkout error:", err)
      setError("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    "w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-5 text-2xl font-semibold">Checkout</h1>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Delivery Form */}
        <div className="rounded bg-white p-5 lg:col-span-2">
          <form onSubmit={handleSubmit}>
            <h2 className="mb-5 text-lg font-semibold">1. Delivery address</h2>

            <div className="mb-4">
              <label className="mb-1 block text-sm font-semibold">
                Full name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="mb-4">
              <label className="mb-1 block text-sm font-semibold">
                Address
              </label>

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="mb-6">
              <label className="mb-1 block text-sm font-semibold">
                Phone number
              </label>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <h2 className="mb-4 text-lg font-semibold">2. Payment method</h2>

            <select
              name="payment_method"
              value={form.payment_method}
              onChange={handleChange}
              className={`${inputClass} mb-5`}
            >
              <option value="COD">Cash on delivery</option>
              <option value="ONLINE">Online payment</option>
            </select>

            {error && (
              <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              disabled={submitting}
              className="rounded-full bg-yellow-400 px-8 py-2 font-medium hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place your order"}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">Order summary</h2>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-3 py-2 text-sm"
            >
              <span>
                {item.product_name} × {item.quantity}
              </span>

              <span className="whitespace-nowrap">
                {money(Number(item.product_price) * item.quantity)}
              </span>
            </div>
          ))}

          <hr className="my-4 border-gray-200" />

          <div className="flex justify-between text-lg font-bold text-red-800">
            <span>Order total</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
