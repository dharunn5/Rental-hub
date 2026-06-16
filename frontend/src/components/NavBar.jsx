import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [propertyDropdown, setPropertyDropdown] = useState(false);
  const [loginDropdown, setLoginDropdown] = useState(false);
  const [vehiclesDropdown, setVehiclesDropdown] = useState(false);
  const [electronicsDropdown, setElectronicsDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <h1
            className="text-4xl text-blue-800"
            style={{
              fontFamily: "Libre Caslon Text, serif",
              fontWeight: "700",
            }}
          >
            Rental Hub
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">

            {/* Properties Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setPropertyDropdown(true)}
              onMouseLeave={() => setPropertyDropdown(false)}
            >
              <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                PROPERTIES
                <ChevronDown size={18} />
              </button>

              {propertyDropdown && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-2xl w-60 p-4 border">
                  <ul className="space-y-3">
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Villas
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Appartments
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                      Commercial  {/* Building/ Shop Commercial */}
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Commercial
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Luxury Home
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div
              className="relative py-2"
              onMouseEnter={() => setVehiclesDropdown(true)}
              onMouseLeave={() => setVehiclesDropdown(false)}
            >
              <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                VEHICLES
                <ChevronDown size={18} />
              </button>

              {vehiclesDropdown && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-2xl w-50 p-4 border">
                  <ul className="space-y-3">                    
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Two-wheeler
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                      Four-wheeler  {/* Building/ Shop Commercial */}
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Bus
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Truck
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                Electronics
                <ChevronDown size={18} />
              </button>

              {vehiclesDropdown && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-2xl w-50 p-4 border">
                  <ul className="space-y-3">                    
                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Photo/Videography
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                      Four-wheeler  {/* Building/ Shop Commercial */}
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Bus
                      </a>
                    </li>

                    <li>
                      <a href="#" className="hover:text-blue-600">
                        Truck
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

            {/* Login Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setLoginDropdown(true)}
              onMouseLeave={() => setLoginDropdown(false)}
            >
              <button className="flex items-center gap-1 px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700">
                Sign in
                <ChevronDown size={16} />
              </button>

              {loginDropdown && (
                <div className="absolute center-0 top-full w-30 bg-white rounded-xl shadow-lg border">
                  <ul className="py-2">
                    <li>
                      <a
                        href="/login/customer"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        Renter
                      </a>
                    </li>

                    <li>
                      <a
                        href="/login/owner"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        Owner
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* <button className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700">
              List Property
            </button> */}
          </div>

          {/* Mobile Menu Button */}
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

              <button className="w-full py-2 rounded-full bg-blue-600 text-white">
                Logind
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