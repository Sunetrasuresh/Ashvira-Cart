import { Link } from "react-router-dom"
import { getProductImage, splitPrice } from "../utils/product.js"

const ProductCard = ({ product }) => {
  const { whole, fraction } = splitPrice(product.price)
  const rating = Number(product.rating) || 0

  return (
    <div className="relative h-full rounded-md bg-white transition-all duration-300 ease-in-out hover:z-20 hover:scale-105 hover:shadow-2xl">
      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        className="flex h-52.5 items-center justify-center rounded-t-md bg-gray-50 p-4"
      >
        <img
          src={getProductImage(product)}
          alt={product.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </Link>

      {/* Product Details */}
      <div className="flex h-[calc(100%-210px)] flex-col gap-2 p-3">
        {/* Product Name */}
        <Link
          to={`/product/${product.id}`}
          title={product.name}
          className="line-clamp-2 text-[0.95rem] leading-snug text-gray-900 no-underline hover:text-blue-600"
        >
          {product.name}
        </Link>

        {/* Rating */}
        {rating > 0 && (
          <div className="flex items-center gap-2">
            <span
              className="whitespace-nowrap text-sm text-amber-400"
              aria-label={`${rating} out of 5 stars`}
            >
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
              <span className="text-xs text-blue-600">
                ({product.rating_count})
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="text-2xl font-medium leading-none text-gray-900">
          <sup className="text-xs">$</sup>
          {whole}
          <sup className="text-xs">{fraction}</sup>
        </div>

        {/* Delivery */}
        <div className="text-xs text-gray-600">
          FREE delivery <b className="text-gray-900">tomorrow</b>
        </div>

        {/* Stock Warning */}
        {product.stock > 0 && product.stock <= 10 && (
          <div className="text-xs text-red-700">
            Only {product.stock} left in stock
          </div>
        )}

        {/* View Details Button */}
        <Link
          to={`/product/${product.id}`}
          className="mt-auto rounded bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-gray-900 no-underline transition-colors hover:bg-amber-500"
        >
          View details
        </Link>
      </div>
    </div>
  )
}

export default ProductCard
