const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL || ""

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="100%" height="100%" fill="#f1f1f1"/><text x="50%" y="50%" fill="#999" font-family="Arial" font-size="18" text-anchor="middle" dy=".3em">No image</text></svg>',
  )

// Handles both product objects and individual image paths.
export function resolveImage(image) {
  if (!image) return PLACEHOLDER

  if (typeof image === "object") {
    return getProductImage(image)
  }

  if (/^(https?:\/\/|data:)/i.test(image)) return image

  return `${BASE_URL.replace(/\/$/, "")}/${image.replace(/^\//, "")}`
}

// Get product image.
export function getProductImage(product) {
  return resolveImage(product.image_url || product.image)
}

// Get category name.
export function getCategoryName(product) {
  if (product.category_name) return product.category_name

  const c = product.category

  if (c && typeof c === "object") return c.name

  return String(c ?? "Other")
}

// Split price into whole and decimal parts.
export function splitPrice(price) {
  const [whole, fraction] = Number(price || 0)
    .toFixed(2)
    .split(".")

  return {
    whole: Number(whole).toLocaleString("en-US"),
    fraction,
  }
}

// Format price.
export function money(price) {
  return Number(price || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  })
}
