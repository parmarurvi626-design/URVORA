
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#172B4D] text-white px-8 md:px-16 py-16 scroll-mt-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold tracking-widest">
            URVORA
          </h2>

          <p className="text-xs tracking-[3px] mt-2 text-gray-300">
            THE ART OF EVERYDAY SELF-CARE
          </p>

          <p className="text-sm text-gray-300 mt-5 leading-7">
            Make every day a little more beautiful with URVORA.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm tracking-widest mb-5">
            QUICK LINKS
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-300">

            <Link to="/" className="hover:text-white transition duration-300">
              Home
            </Link>

            <Link to="/#products" className="hover:text-white transition duration-300">
              Shop
            </Link>

            <Link to="/#about" className="hover:text-white transition duration-300">
              About
            </Link>

            <Link to="/#contact" className="hover:text-white transition duration-300">
              Contact
            </Link>

          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm tracking-widest mb-5">
            GET IN TOUCH
          </h3>

          <p className="text-sm text-gray-300">
            We'd love to hear from you.
          </p>

          <a
            href="mailto:support@urvora.com"
            className="text-sm text-gray-300 mt-4 block hover:text-white transition"
          >
            Email: support@urvora.com
          </a>

          <p className="text-sm text-gray-300 mt-2">
            Customer Care: Mon - Sat
          </p>
        </div>

      </div>

      {/* Follow Us */}
      <div className="mt-12">
        <h3 className="text-sm tracking-widest mb-5">
          FOLLOW US
        </h3>

        <div className="flex gap-6 text-sm text-gray-300">

          <a href="#" className="hover:text-white transition duration-300">
            Instagram
          </a>

          <a href="#" className="hover:text-white transition duration-300">
            Pinterest
          </a>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center">
        <p className="text-xs text-gray-400">
          © 2026 URVORA. All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;