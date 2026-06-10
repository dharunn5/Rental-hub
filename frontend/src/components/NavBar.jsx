import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [dropdown, setDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
         <h1
  className="text-4xl text-blue-800"
  style={{ fontFamily: "Libre Caslon Text, serif", fontWeight: "700" }}
>
  Rental Hub
</h1>
          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">

            {/* Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdown(true)}
              onMouseLeave={() => setDropdown(false)}
            >
              <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                Properties
                <ChevronDown size={18} />
              </button>

              {dropdown && (
                <div className="absolute top-10 left-0 bg-white shadow-xl rounded-2xl w-64 p-4">
                  <ul className="space-y-3">
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Apartments
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Villas
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Houses
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Commercial
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Luxury Homes
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <a href="#" className="hover:text-blue-600">
              Services
            </a>

            <a href="#" className="hover:text-blue-600">
              Locations
            </a>

            <a href="#" className="hover:text-blue-600">
              Agents
            </a>

            <a href="#" className="hover:text-blue-600">
              Pricing
            </a>
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="px-5 py-2 rounded-full border border-gray-300 hover:bg-gray-100">
              Login
            </button>

            <button className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700">
              List Property
            </button>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <a href="#">Properties</a>
              <a href="#">Services</a>
              <a href="#">Locations</a>
              <a href="#">Agents</a>
              <a href="#">Pricing</a>

              <button className="w-full py-2 rounded-full border">
                Login
              </button>

              <button className="w-full py-2 rounded-full bg-blue-600 text-white">
                List Property
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}