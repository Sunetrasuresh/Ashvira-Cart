import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { money, resolveImage } from "../utils/product"

function CartPage() {
  const { cartItems, total, removeFromCart, updateQuantity } = useCart()

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="rounded bg-white px-6 py-16 text-center">
          <h1 className="mb-3 text-2xl font-semibold">Your cart is empty</h1>

          <p className="mb-5 text-sm text-gray-500">
            Add some products and they will show up here.
          </p>

          <Link
            to="/"
            className="inline-block rounded-full bg-yellow-400 px-6 py-2 text-sm hover:bg-yellow-500"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-3 py-4 lg:px-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Cart Items */}
        <div className="rounded bg-white p-4 lg:col-span-3">
          <h1 className="mb-4 text-2xl font-semibold">Shopping cart</h1>

          <div className="mb-2 border-b pb-2 text-right text-sm text-gray-500">
            Price
          </div>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-start gap-4 border-b py-5"
            >
              <img
                className="h-32 w-32 object-contain"
                src={resolveImage(item.product_image_url || item.product_image)}
                alt={item.product_name}
              />

              <div className="min-w-0 flex-1">
                <div className="text-lg font-medium">{item.product_name}</div>

                <div className="mb-3 text-sm text-green-700">In stock</div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
                    <button
                      className="px-3 py-1 hover:bg-gray-200"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      {item.quantity === 1 ? "🗑" : "−"}
                    </button>

                    <span className="px-3 text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      className="px-3 py-1 hover:bg-gray-200"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="text-sm text-blue-700 hover:underline"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="whitespace-nowrap text-lg font-bold">
                {money(Number(item.product_price) * item.quantity)}
              </div>
            </div>
          ))}

          <div className="pt-4 text-right text-lg">
            Subtotal ({itemCount} item{itemCount === 1 ? "" : "s"}):{" "}
            <b>{money(total)}</b>
          </div>
        </div>

        {/* Checkout Summary */}
        <div className="h-fit rounded bg-white p-4">
          <div className="mb-3 text-sm text-green-700">
            ✓ Your order qualifies for FREE delivery
          </div>

          <div className="mb-4 text-lg">
            Subtotal ({itemCount} items):
            <b className="ml-1">{money(total)}</b>
          </div>

          <Link
            to="/checkout"
            className="block rounded-full bg-yellow-400 py-2 text-center text-sm font-medium hover:bg-yellow-500"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CartPage
