import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram} from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link href="/" className="mb-4 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <ShoppingBag size={22} />
            </div>
            <span className="text-2xl font-bold text-white">Cartiva</span>
          </Link>

          <p className="max-w-xs text-sm leading-6 text-slate-400">
            Discover products you love. Shop smarter, explore more, and
            enjoy a seamless shopping experience with Cartiva.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="transition hover:text-white">Home</Link></li>
            <li><Link href="/cart" className="transition hover:text-white">Shopping Cart</Link></li>
            <li><Link href="/" className="transition hover:text-white">All Products</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-4 font-semibold text-white">Customer Support</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="transition hover:text-white">Help Center</Link></li>
            <li><Link href="/" className="transition hover:text-white">Shipping Information</Link></li>
            <li><Link href="/" className="transition hover:text-white">Returns & Refunds</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="mb-4 font-semibold text-white">Follow Us</h3>
          <p className="mb-4 text-sm text-slate-400">
            Stay connected and discover what is new.
          </p>

          <div className="flex gap-3">
            <a href="https://github.com" target="_blank" rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-700 p-2 transition hover:border-primary hover:bg-primary hover:text-white">
                <FaGithub size={24} />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-700 p-2 transition hover:border-primary hover:bg-primary hover:text-white">
              <FaLinkedin size={24} />
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              aria-label="Instagram"
              className="rounded-lg border border-slate-700 p-2 transition hover:border-primary hover:bg-primary hover:text-white">
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Cartiva. All rights reserved.</p>
          <p>Designed with care for a better shopping experience.</p>
        </div>
      </div>
    </footer>
  );
}
