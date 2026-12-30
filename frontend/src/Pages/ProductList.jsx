import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import ProductCard from "../Components/ProductCard.jsx"
import { getCategoryName, getProductImage } from "../utils/product.js"

const PAGE_SIZE = 24

const slides = [
  {
    title: "Everything you need, delivered fast",
    description: "Shop thousands of products across every category.",
    style: "bg-gradient-to-r from-[#232f3e] via-[#37475a] to-[#485769]",
  },
  {
    title: "New arrivals in beauty and home",
    description: "Fresh picks added to the catalog.",
    style: "bg-gradient-to-r from-[#0b3d4a] via-[#007185] to-[#3a9aa8]",
  },
  {
    title: "Top-rated products",
    description: "Sort by rating to see what customers love most.",
    style: "bg-gradient-to-r from-[#5a2a0c] via-[#c7511f] to-[#e8863f]",
  },
]

function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [params, setParams] = useSearchParams()
  const [activeSlide, setActiveSlide] = useState(0)

  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

  const q = (params.get("q") || "").toLowerCase()
  const category = params.get("category") || ""
  const sort = params.get("sort") || "featured"

  // Fetch Products
  useEffect(() => {
    fetch(`${BASEURL}/api/products/`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch products")
        return response.json()
      })
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.results || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [BASEURL])

  // Hero auto-play
  useEffect(() => {
    if (loading || q || category) return

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [loading, q, category])

  // Reset pagination when filters change
  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [q, category, sort])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params)

    if (value) next.set(key, value)
    else next.delete(key)

    setParams(next)
  }

  // Get categories
  const categories = useMemo(() => {
    const counts = {}

    products.forEach((p) => {
      const name = getCategoryName(p)
      counts[name] = (counts[name] || 0) + 1
    })

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name)
  }, [products])

  // Search, Filter and Sort
  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesQ =
        !q || `${p.name} ${p.description || ""}`.toLowerCase().includes(q)

      const matchesCat = !category || getCategoryName(p) === category

      return matchesQ && matchesCat
    })

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price)
    }

    if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price)
    }

    if (sort === "rating") {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }

    return list
  }, [products, q, category, sort])

  const isFiltering = !!(q || category)

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded bg-red-100 p-4 text-red-700">
          Could not load products: {error}. Check that the Django server is
          running.
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Category Strip */}
      <div className="flex gap-1 overflow-x-auto bg-[#232f3e] px-2 py-2 whitespace-nowrap">
        <button
          onClick={() => updateParam("category", "")}
          className={`border-b-2 px-4 py-2 text-sm text-white ${
            !category
              ? "border-[#febd69] font-bold"
              : "border-transparent hover:border-white"
          }`}
        >
          All
        </button>

        {categories.map((c) => (
          <button
            key={c}
            onClick={() => updateParam("category", c)}
            className={`border-b-2 px-4 py-2 text-sm text-white ${
              category === c
                ? "border-[#febd69] font-bold"
                : "border-transparent hover:border-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Hero and Category Cards */}
      {!isFiltering && !loading && (
        <>
          {/* Hero Carousel */}
          <div className="relative">
            <div
              className={`flex h-80 flex-col justify-center px-[8%] text-white transition-colors duration-500 ${slides[activeSlide].style}`}
            >
              <h2 className="max-w-140 text-3xl font-bold md:text-5xl">
                {slides[activeSlide].title}
              </h2>

              <p className="mt-3 max-w-120 text-base opacity-90 md:text-lg">
                {slides[activeSlide].description}
              </p>

              <div className="mt-6 flex gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    className={`h-2 w-8 rounded-full ${
                      activeSlide === index ? "bg-white" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-30 bg-linear-to-t from-[#e3e6e6] to-transparent" />
          </div>

          {/* Category Cards */}
          <div className="relative z-10 mx-auto -mt-20 max-w-[1600px] px-3 pb-4 lg:px-6">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {categories.slice(0, 4).map((c) => {
                const items = products
                  .filter((p) => getCategoryName(p) === c)
                  .slice(0, 4)

                return (
                  <div
                    key={c}
                    className="relative h-full rounded bg-white p-4 transition-all duration-300 ease-in-out hover:z-20 hover:scale-105 hover:shadow-xl"
                  >
                    <h3 className="mb-3 text-lg font-bold">{c}</h3>

                    <div className="grid grid-cols-2 gap-2">
                      {items.map((p) => (
                        <img
                          key={p.id}
                          src={getProductImage(p)}
                          alt={p.name}
                          loading="lazy"
                          className="aspect-square w-full bg-gray-50 object-contain"
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => updateParam("category", c)}
                      className="mt-3 text-sm text-[#007185] hover:text-[#c7511f] hover:underline"
                    >
                      See more
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Product Results */}
      <div
        className={`mx-auto max-w-[1600px] px-3 lg:px-6 ${
          isFiltering || loading ? "pt-4" : "pt-4"
        }`}
      >
        {/* Heading and Sorting */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded bg-white p-4">
          <div>
            <h1 className="text-lg font-semibold">
              {isFiltering ? "Results" : "Recommended for you"}
            </h1>

            {!loading && (
              <small className="text-gray-500">
                {filtered.length} product{filtered.length === 1 ? "" : "s"}
                {q && <> for "{params.get("q")}"</>}
                {category && <> in {category}</>}
              </small>
            )}
          </div>

          <select
            className="rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            value={sort}
            onChange={(e) =>
              updateParam(
                "sort",
                e.target.value === "featured" ? "" : e.target.value,
              )
            }
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Avg. customer rating</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3 pb-6 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
          {loading &&
            Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-85 animate-pulse rounded bg-white" />
            ))}

          {!loading &&
            filtered
              .slice(0, visible)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        {/* No Products */}
        {!loading && filtered.length === 0 && (
          <div className="mb-5 rounded bg-white py-12 text-center">
            <p className="mb-3">No products match your search.</p>

            <button
              className="rounded-full bg-yellow-400 px-5 py-2 hover:bg-yellow-500"
              onClick={() => setParams({})}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Show More */}
        {!loading && visible < filtered.length && (
          <div className="pb-10 text-center">
            <button
              className="rounded-full bg-yellow-400 px-8 py-2 font-medium hover:bg-yellow-500"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
            >
              Show more products
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductList
