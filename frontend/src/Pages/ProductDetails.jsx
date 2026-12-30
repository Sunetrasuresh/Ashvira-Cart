import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { getAccessToken } from "../utils/auth"
import { getCategoryName, getProductImage, money } from "../utils/product"

function ProductDetails() {
  const { id } = useParams()
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setLoading(true)

    fetch(`${BASEURL}/api/products/${id}/`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch product details")
        return response.json()
      })
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [id, BASEURL])

  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded bg-red-100 p-4 text-red-700">
          {error || "No product found"}
        </div>

        <Link
          to="/"
          className="mt-3 inline-block text-blue-700 hover:underline"
        >
          Back to products
        </Link>
      </div>
    )
  }

  const category = getCategoryName(product)
  const rating = Number(product.rating) || 0

  const requireLogin = () => {
    if (!getAccessToken()) {
      navigate("/login")
      return true
    }
    return false
  }

  const handleAddToCart = async () => {
    if (requireLogin()) return

    await addToCart(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = async () => {
    if (requireLogin()) return

    await addToCart(product.id)
    navigate("/checkout")
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-4">
      {/* Breadcrumb */}
      <nav className="mb-4 text-sm">
        <Link to="/" className="text-blue-700 hover:underline">
          Home
        </Link>

        <span className="mx-2 text-gray-400">›</span>

        <Link
          to={`/?category=${encodeURIComponent(category)}`}
          className="text-blue-700 hover:underline"
        >
          {category}
        </Link>
      </nav>

      <div className="rounded bg-white p-5">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Product Image */}
          <div className="flex items-center justify-center md:col-span-5">
            <div className="flex h-100 w-full items-center justify-center bg-gray-50 p-5">
              <img
                src={getProductImage(product)}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="md:col-span-4">
            <h1 className="text-2xl font-medium">{product.name}</h1>

            {rating > 0 && (
              <div className="my-3 flex items-center gap-2">
                <span>{rating.toFixed(1)}</span>

                <span className="text-amber-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <i
                      key={i}
                      className={
                        rating >= i
                          ? "bi bi-star-fill"
                          : rating >= i - 0.5
                            ? "bi bi-star-half"
                            : "bi bi-star"
                      }
                    ></i>
                  ))}
                </span>

                {product.rating_count > 0 && (
                  <span className="text-sm text-blue-700">
                    {product.rating_count} ratings
                  </span>
                )}
              </div>
            )}

            <hr className="my-4 border-gray-200" />

            <div className="text-3xl">{money(product.price)}</div>

            <div className="my-2 text-sm text-gray-600">
              Inclusive of all taxes
            </div>

            <hr className="my-4 border-gray-200" />

            <h2 className="mb-2 font-semibold">About this item</h2>

            <p className="text-sm leading-6 text-gray-600">
              {product.description || "No description available."}
            </p>
          </div>

          {/* Buy Box */}
          <div className="h-fit rounded-lg border border-gray-300 p-4 md:col-span-3">
            <div className="text-2xl font-medium">{money(product.price)}</div>

            <div className="my-3 text-sm text-gray-600">
              FREE delivery <b className="text-gray-900">tomorrow</b>
            </div>

            <div className="font-semibold text-green-700">In stock</div>

            {product.stock > 0 && product.stock <= 10 && (
              <div className="mt-2 text-sm text-red-700">
                Only {product.stock} left in stock
              </div>
            )}

            <button
              className="mt-4 w-full rounded-full bg-yellow-400 py-2 font-medium hover:bg-yellow-500"
              onClick={handleAddToCart}
            >
              {added ? "Added to cart" : "Add to cart"}
            </button>

            <button
              className="mt-3 w-full rounded-full bg-orange-400 py-2 font-medium hover:bg-orange-500"
              onClick={handleBuyNow}
            >
              Buy now
            </button>

            <div className="mt-4 text-sm text-gray-500">
              🔒 Secure transaction
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
