function Footer() {
  const linkClass =
    "mb-1 block text-xs text-gray-300 no-underline transition hover:text-orange-500"

  const headingClass = "mb-2 text-sm font-bold text-orange-500"

  return (
    <footer className="mt-auto">
      {/* Back to top */}
      <button
        className="w-full bg-orange-500 py-2 text-xs font-bold text-black transition hover:bg-orange-600"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="bi bi-arrow-up mr-2"></i>
        Back to top
      </button>

      {/* Footer links */}
      <div className="bg-black py-5 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-5 md:grid-cols-4">
          <div>
            <h6 className={headingClass}>Get to know us</h6>
            <a className={linkClass} href="#about">
              About us
            </a>
            <a className={linkClass} href="#careers">
              Careers
            </a>
            <a className={linkClass} href="#press">
              Press
            </a>
          </div>

          <div>
            <h6 className={headingClass}>Make money with us</h6>
            <a className={linkClass} href="#sell">
              Sell products
            </a>
            <a className={linkClass} href="#affiliate">
              Become an affiliate
            </a>
          </div>

          <div>
            <h6 className={headingClass}>Payment</h6>
            <a className={linkClass} href="#cards">
              Credit and debit cards
            </a>
            <a className={linkClass} href="#cod">
              Pay on delivery
            </a>
          </div>

          <div>
            <h6 className={headingClass}>Help & Support</h6>
            <a className={linkClass} href="#orders">
              Your orders
            </a>
            <a className={linkClass} href="#returns">
              Returns
            </a>
            <a className={linkClass} href="#contact">
              Contact us
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-orange-500/30 bg-black py-2 text-center text-xs text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="font-bold text-orange-500">Ashivara</span>. All rights
        reserved.
      </div>
    </footer>
  )
}

export default Footer
