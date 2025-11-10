import React, { useState } from "react";
import {
  MapPin,
  Users,
  Search,
  Home,
  User,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  X,
  Star,
  Wifi,
  Droplet,
  Lock,
  WashingMachine,
  BookOpen,
  Tv,
  ParkingCircle,
  Utensils,
  Phone,
  Mail,
  Menu,
} from "lucide-react";

// Mock Data
const hostels = [
  {
    id: 1,
    name: "Random Hostel Name 1",
    description:
      "The best hostel you will ever see in your entire life. If you are not comming, you don't know what you are missing out.\nPlease yaar.. come yaar...The best hostel you will ever see in your entire life. If you are not comming, you don't know what you are missing out.",
    location:
      "near sneha chicken center, Bahadurpally, Hyderabad, Telangana 500043",
    price: 5000,
    rating: 4,
    gender: "male",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
    ],
    rooms: [
      { type: "2 - Sharing", price: 6500, vacant: 2, attached: true },
      { type: "3 - Sharing", price: 6000, vacant: 1, attached: true },
      { type: "4 - Sharing", price: 5500, vacant: 5, attached: true },
      { type: "5 - Sharing", price: 5000, vacant: 0, attached: false },
    ],
    facilities: ["Wi-Fi", "Hot water", "Washing Machine", "Locker"],
    toiletType: "Western",
    deposit: 1000,
  },
  {
    id: 2,
    name: "Random Hostel Name 2",
    description:
      "The best hostel you will ever see in your entire life. If you are not comming, you don't know what you are missing out.\nPlease yaar.. come yaar...The best hostel you will ever see in your entire life. If you are not comming, you don't know what you are missing out.",
    location:
      "near sneha chicken center, Bahadurpally, Hyderabad, Telangana 500043",
    price: 4500,
    rating: 4,
    gender: "male",
    images: ["/api/placeholder/800/600"],
    rooms: [
      { type: "2 - Sharing", price: 6500, vacant: 3, attached: true },
      { type: "3 - Sharing", price: 6000, vacant: 2, attached: true },
    ],
    facilities: ["Wi-Fi", "Hot water", "Locker"],
    toiletType: "Western",
    deposit: 1000,
  },
];

const locations = [
  "Maisammaguda, Hyderabad",
  "Bahadurpally, Hyderabad",
  "Kompally, Hyderabad",
  "Pragathi Nagar, Hyderabad",
];

// Header Component
const Header = ({
  currentPage,
  setCurrentPage,
  setShowAuth,
  isLoggedIn,
  setIsLoggedIn,
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => setCurrentPage("home")}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg leading-none">Hostel</div>
            <div className="font-bold text-lg leading-none">Space</div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Search className="w-5 h-5" />
          </button>
          {isLoggedIn ? (
            <button
              onClick={() => setCurrentPage("profile")}
              className="px-6 py-2 hover:bg-gray-100 rounded-lg font-medium"
            >
              Profile
            </button>
          ) : (
            <button
              onClick={() => setShowAuth("signin")}
              className="px-6 py-2 hover:bg-gray-100 rounded-lg font-medium"
            >
              Sign in
            </button>
          )}
          <button
            onClick={() => setCurrentPage("add-hostel")}
            className="px-6 py-2 bg-white border-2 border-black rounded-lg font-medium hover:bg-gray-50"
          >
            Add your Hostel
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden">
            <div className="p-4 space-y-2">
              <button
                onClick={() => {
                  setShowAuth("signin");
                  setShowMobileMenu(false);
                }}
                className="w-full px-6 py-2 hover:bg-gray-100 rounded-lg font-medium text-left"
              >
                Sign in
              </button>
              <button
                onClick={() => {
                  setCurrentPage("add-hostel");
                  setShowMobileMenu(false);
                }}
                className="w-full px-6 py-2 bg-white border-2 border-black rounded-lg font-medium hover:bg-gray-50"
              >
                Add your Hostel
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Auth Modal
const AuthModal = ({ type, onClose, onSuccess, onSwitch }) => {
  const [step, setStep] = useState(type === "signup" ? 1 : "signin");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleOtpChange = (index, value) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerify = () => {
    onSuccess();
    onClose();
  };

  if (step === "otp") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
          <button onClick={onClose} className="absolute top-4 right-4">
            <X className="w-6 h-6" />
          </button>

          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Home className="w-6 h-6 text-white" />
          </div>

          <p className="text-center mb-6">
            Enter the 6 digit OTP sent to xxxxxxxx{phone.slice(-2)}
          </p>

          <div className="flex justify-center space-x-2 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                className="w-12 h-12 border-2 border-purple-600 rounded-lg text-center text-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-medium hover:opacity-90"
          >
            Verify
          </button>

          <p className="text-center mt-4 text-sm text-gray-600">
            Didn't reveived OTP?{" "}
            <button className="text-purple-600 font-medium">Resend it</button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4">
          <X className="w-6 h-6" />
        </button>

        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center mx-auto mb-6">
          <Home className="w-6 h-6 text-white" />
        </div>

        <h2 className="text-2xl font-bold text-center mb-6">
          {type === "signin" ? "Sign in" : "Create an account"}
        </h2>

        <input
          type="text"
          placeholder="E-mail or Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-600"
        />

        {type === "signin" && (
          <>
            <div className="relative mb-2">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-purple-600">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-purple-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div className="text-right mb-4">
              <button className="text-sm text-purple-600">
                Forgot password
              </button>
            </div>
          </>
        )}

        <button
          onClick={() => (type === "signup" ? setStep("otp") : handleVerify())}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-medium hover:opacity-90 mb-4"
        >
          {type === "signin" ? "Sign in" : "Next"}
        </button>

        <div className="text-center text-gray-500 mb-4">or</div>

        <button className="w-full py-3 border-2 border-gray-300 rounded-full flex items-center justify-center space-x-2 hover:bg-gray-50">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <p className="text-center mt-6 text-sm">
          {type === "signin" ? "New user?" : "Already an user?"}{" "}
          <button onClick={onSwitch} className="text-purple-600 font-medium">
            {type === "signin" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

// Home Page
const HomePage = ({ setCurrentPage, setSelectedHostel }) => {
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");
  const [sharing, setSharing] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showSharingDropdown, setShowSharingDropdown] = useState(false);
  const [priceRange, setPriceRange] = useState([2000, 10000]);
  const [ratingFilter, setRatingFilter] = useState(3);
  const [sortBy, setSortBy] = useState("price");

  const handleSearch = () => {
    setShowResults(true);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="w-full px-4 py-3 border-2 border-purple-600 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    <span className="truncate">{location || "Location"}</span>
                  </div>
                  <ChevronDown className="w-5 h-5" />
                </button>
                {showLocationDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-purple-600 rounded-xl shadow-lg z-10">
                    {locations.map((loc, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setLocation(loc);
                          setShowLocationDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-purple-50 first:rounded-t-xl last:rounded-b-xl"
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl appearance-none bg-white"
              >
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              <div className="relative">
                <button
                  onClick={() => setShowSharingDropdown(!showSharingDropdown)}
                  className="w-full px-4 py-3 border-2 border-purple-600 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span className="truncate">
                      {sharing || "Sharing Type"}
                    </span>
                  </div>
                  <ChevronDown className="w-5 h-5" />
                </button>
                {showSharingDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-purple-600 rounded-xl shadow-lg z-10">
                    {[
                      "All",
                      "Above 4 persons",
                      "4 persons",
                      "3 persons",
                      "2 persons",
                      "Private or Single person",
                    ].map((option, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setSharing(option);
                          setShowSharingDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-purple-50 first:rounded-t-xl last:rounded-b-xl flex items-center justify-between"
                      >
                        <span>{option}</span>
                        {sharing === option && (
                          <div className="w-5 h-5 bg-purple-600 rounded"></div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl p-3 hover:opacity-90"
              >
                <ChevronRight className="w-6 h-6 mx-auto" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className="lg:w-80 bg-white rounded-2xl p-6 h-fit">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-purple-600">Filter</h3>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-3">Price range</h4>
                <div className="flex gap-4 mb-3">
                  <div className="flex-1">
                    <label className="text-xs text-gray-500">min</label>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-500">max</label>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20000"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([Number(e.target.value), priceRange[1]])
                  }
                  className="w-full accent-purple-600"
                />
              </div>

              <div>
                <h4 className="font-semibold mb-3">Ratings</h4>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    <option value="price">Pricing</option>
                    <option value="rating">Rating</option>
                  </select>
                  <select className="px-4 py-2 border rounded-lg">
                    <option>Rating</option>
                  </select>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="1" fill="currentColor" />
                    <circle cx="12" cy="5" r="1" fill="currentColor" />
                    <circle cx="12" cy="19" r="1" fill="currentColor" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {hostels.map((hostel) => (
                  <div
                    key={hostel.id}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-purple-600"
                    onClick={() => {
                      setSelectedHostel(hostel);
                      setCurrentPage("details");
                    }}
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={hostel.images[0]}
                        alt={hostel.name}
                        className="w-full md:w-48 h-48 object-cover rounded-xl"
                      />

                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">
                          {hostel.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                          {hostel.description}
                        </p>
                        <div className="flex items-start space-x-2 mb-3">
                          <MapPin className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
                          <p className="text-sm text-gray-600">
                            {hostel.location}
                          </p>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < hostel.rating
                                  ? "fill-purple-600 text-purple-600"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="text-sm text-gray-600 ml-2">
                            {hostel.rating}/5 Rating
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <div className="bg-purple-100 px-6 py-3 rounded-xl mb-4">
                          <div className="text-3xl font-bold text-purple-600">
                            ₹ {hostel.price}
                          </div>
                          <div className="text-sm text-gray-600">/mo</div>
                        </div>
                        <button className="text-purple-600 font-medium flex items-center space-x-2 hover:underline">
                          <span>Click to know more</span>
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className=" bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Find your perfect <span className="text-purple-600">Hostel</span>{" "}
            near you.
          </h1>
          <p className="text-gray-600 text-lg mb-12">
            Search among different Hostels, PGs and Private rooms as you prefer.
          </p>

          {/* Search Form */}
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl flex items-center justify-between hover:border-purple-600 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-600">
                      {location || "Location"}
                    </span>
                  </div>
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </button>
                {showLocationDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-purple-600 rounded-xl shadow-xl z-10 overflow-hidden">
                    {locations.map((loc, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setLocation(loc);
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-purple-50 transition-colors ${
                          location === loc
                            ? "bg-purple-600 text-white hover:bg-purple-700"
                            : ""
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl appearance-none bg-white hover:border-purple-600 transition-colors focus:outline-none focus:border-purple-600"
              >
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              <div className="relative">
                <button
                  onClick={() => setShowSharingDropdown(!showSharingDropdown)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl flex items-center justify-between hover:border-purple-600 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-600">
                      {sharing || "Sharing Type"}
                    </span>
                  </div>
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl p-4 hover:opacity-90 transition-opacity"
              >
                <ChevronRight className="w-6 h-6 mx-auto" />
              </button>
            </div>
          </div>
        </div>

        {/* Wave Background */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg viewBox="0 0 1440 320" className="w-full">
            <path
              fill="url(#gradient)"
              fillOpacity="1"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            >
              <animate
                attributeName="d"
                dur="10s"
                repeatCount="indefinite"
                values="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                        M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,170.7C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                        M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </path>
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
};

// Hostel Details Page
const DetailsPage = ({ hostel, onBack }) => {
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-purple-600 mb-6 hover:underline"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{hostel.name}</h1>
                <p className="text-gray-600 text-sm">{hostel.location}</p>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < hostel.rating
                        ? "fill-purple-600 text-purple-600"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  {hostel.rating}/5 Rating
                </span>
                <span className="text-xs text-gray-400 ml-1">(by Google)</span>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative">
            <div className="aspect-video bg-gray-200">
              <img
                src={hostel.images[currentImage]}
                alt={hostel.name}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={() => setCurrentImage(Math.max(0, currentImage - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50"
              disabled={currentImage === 0}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() =>
                setCurrentImage(
                  Math.min(hostel.images.length - 1, currentImage + 1)
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50"
              disabled={currentImage === hostel.images.length - 1}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {hostel.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`w-2 h-2 rounded-full ${
                    i === currentImage ? "bg-purple-600" : "bg-white"
                  }`}
                />
              ))}
            </div>
            <p className="absolute bottom-4 right-4 text-xs text-white bg-black bg-opacity-50 px-2 py-1 rounded">
              *Above pictures are provided by the owner
            </p>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* About */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">About the Hostel</h2>
              <p className="text-gray-600 whitespace-pre-line">
                {hostel.description}
              </p>
            </div>

            {/* Rent */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Rent</h2>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Starting from</div>
                  <div className="text-3xl font-bold text-purple-600">
                    ₹ {hostel.price}
                  </div>
                  <div className="text-sm text-gray-500">per month</div>
                </div>
              </div>
              <div className="border rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-2">
                  Security Deposit / Advance
                </p>
                <p className="text-2xl font-bold">₹ {hostel.deposit}</p>
              </div>
            </div>

            {/* Available Rooms */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Available rooms</h2>
                <div className="flex items-center space-x-2 text-sm">
                  <Utensils className="w-4 h-4 text-purple-600" />
                  <span>Food included</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left text-sm text-gray-500">
                      <th className="pb-3 font-medium">Type</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">No. of rooms Vacant</th>
                      <th className="pb-3 font-medium">Attached Bathroom</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hostel.rooms.map((room, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-4">{room.type}</td>
                        <td className="py-4 font-semibold">₹ {room.price}</td>
                        <td className="py-4">
                          <span className="text-purple-600 font-bold text-lg">
                            {room.vacant}
                          </span>
                        </td>
                        <td className="py-4">{room.attached ? "Yes" : "No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-4 italic">
                *Prices are as per one room
              </p>

              <div className="flex items-center space-x-8 mt-6">
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7h18M3 12h18M3 17h18"
                    />
                  </svg>
                  <span className="text-sm">Western</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span className="text-sm">Traditional</span>
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">
                Facilities{" "}
                <span className="text-sm font-normal text-gray-500">
                  provided by the Hostel
                </span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hostel.facilities.map((facility, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    {facility === "Wi-Fi" && (
                      <Wifi className="w-5 h-5 text-purple-600" />
                    )}
                    {facility === "Hot water" && (
                      <Droplet className="w-5 h-5 text-purple-600" />
                    )}
                    {facility === "Washing Machine" && (
                      <WashingMachine className="w-5 h-5 text-purple-600" />
                    )}
                    {facility === "Locker" && (
                      <Lock className="w-5 h-5 text-purple-600" />
                    )}
                    <span className="text-sm">{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Contact</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">
                    {hostel.name} Boys hostel, {hostel.location}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-600">+91 98765XXXXX</span>
                  </div>
                  <button className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700">
                    <Phone className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-600">HostenName@gmail.com</span>
                  </div>
                  <button className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700">
                    <Mail className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center py-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl">
          <h2 className="text-4xl font-bold text-white mb-4">Happy Living!</h2>
        </div>
      </div>
    </div>
  );
};

// Add Hostel Form
const AddHostelPage = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    roomTypes: {
      "2-sharing": false,
      "3-sharing": false,
      "4-sharing": false,
      "5-sharing": false,
      private: false,
    },
    rent: {
      "2-sharing": "",
      "3-sharing": "",
      "4-sharing": "",
    },
    vacantRooms: {
      "2-sharing": 0,
      "3-sharing": 0,
      "4-sharing": 0,
    },
    attachedBathroom: {
      "2-sharing": false,
      "3-sharing": false,
      "4-sharing": false,
    },
    toiletType: [],
    bathroomType: "western",
    facilities: [],
    images: [],
    ownerName: "",
    email: "",
    phone: "",
    altPhone: "",
    address: "",
  });

  const facilities = [
    { id: "wifi", label: "Wi-Fi", icon: Wifi },
    { id: "hotwater", label: "Hot water", icon: Droplet },
    { id: "locker", label: "Locker", icon: Lock },
    { id: "washing", label: "Washing Machine", icon: WashingMachine },
    { id: "cot", label: "Cot", icon: null },
    { id: "cctv", label: "CC TV security", icon: Tv },
    { id: "cleaning", label: "Cleaning", icon: null },
    { id: "study", label: "Study Table", icon: BookOpen },
    { id: "parking", label: "Parking", icon: ParkingCircle },
  ];

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Hostel registration submitted successfully!");
    onBack();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-purple-600 mb-6 hover:underline"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h1 className="text-3xl font-bold text-center mb-8">
            Hostel / PG registration form
          </h1>

          {/* Property Details */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-6">
              Property details
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Hostel name
                </label>
                <input
                  type="text"
                  placeholder="Free Chaitanya Boys Jail ( Hostel )"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">Location</label>
                  <button className="text-sm text-purple-600">
                    set current location
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="H.No 1122 38/7A, random veedhi, veedhi kukka pakkana, maa ooru."
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Hostel description{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  placeholder="Describe about your hostel"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Types of rooms available
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "2 - sharing",
                    "3 - sharing",
                    "4 - sharing",
                    "5 - sharing",
                    "Private",
                  ].map((type) => (
                    <label
                      key={type}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.roomTypes[type.toLowerCase()]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            roomTypes: {
                              ...formData.roomTypes,
                              [type.toLowerCase()]: e.target.checked,
                            },
                          })
                        }
                        className="w-5 h-5 accent-purple-600"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Rent{" "}
                  <span className="text-gray-400 font-normal">
                    (per person)
                  </span>
                </label>
                <div className="space-y-3">
                  {["2", "3", "4"].map((num) => (
                    <div key={num} className="flex items-center space-x-4">
                      <span className="w-24">{num} - sharing</span>
                      <span>:</span>
                      <span className="text-purple-600">₹</span>
                      <input
                        type="number"
                        placeholder="6500"
                        value={formData.rent[`${num}-sharing`]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            rent: {
                              ...formData.rent,
                              [`${num}-sharing`]: e.target.value,
                            },
                          })
                        }
                        className="flex-1 px-4 py-2 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vacant Rooms */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-6">Vacant rooms</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-sm text-gray-500">
                    <th className="pb-3"></th>
                    <th className="pb-3 font-medium italic">
                      No. of rooms vacant
                    </th>
                    <th className="pb-3 font-medium italic">
                      Attached bathroom
                    </th>
                    <th className="pb-3 font-medium italic">Toilet type</th>
                  </tr>
                </thead>
                <tbody>
                  {["2", "3", "4"].map((num) => (
                    <tr key={num} className="border-b">
                      <td className="py-4">{num} - sharing</td>
                      <td className="py-4">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() =>
                              setFormData({
                                ...formData,
                                vacantRooms: {
                                  ...formData.vacantRooms,
                                  [`${num}-sharing`]: Math.max(
                                    0,
                                    formData.vacantRooms[`${num}-sharing`] - 1
                                  ),
                                },
                              })
                            }
                            className="w-8 h-8 border rounded hover:bg-gray-50"
                          >
                            −
                          </button>
                          <span className="w-12 text-center font-semibold">
                            {formData.vacantRooms[`${num}-sharing`]}
                          </span>
                          <button
                            onClick={() =>
                              setFormData({
                                ...formData,
                                vacantRooms: {
                                  ...formData.vacantRooms,
                                  [`${num}-sharing`]:
                                    formData.vacantRooms[`${num}-sharing`] + 1,
                                },
                              })
                            }
                            className="w-8 h-8 border rounded hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-4">
                        <input
                          type="checkbox"
                          checked={formData.attachedBathroom[`${num}-sharing`]}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              attachedBathroom: {
                                ...formData.attachedBathroom,
                                [`${num}-sharing`]: e.target.checked,
                              },
                            })
                          }
                          className="w-5 h-5 accent-purple-600"
                        />
                      </td>
                      <td className="py-4">
                        <div className="flex space-x-4">
                          <svg
                            className="w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 7h18M3 12h18M3 17h18"
                            />
                          </svg>
                          <svg
                            className="w-5 h-5 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-3">
                Common bathroom type
              </label>
              <div className="flex space-x-8">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7h18M3 12h18M3 17h18"
                    />
                  </svg>
                  <span>Western</span>
                  <input
                    type="radio"
                    name="bathroom"
                    className="w-4 h-4 accent-purple-600"
                  />
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span>Traditional</span>
                  <input
                    type="radio"
                    name="bathroom"
                    className="w-4 h-4 accent-purple-600"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Facilities */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-6">Facilities provided</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {facilities.map((facility) => (
                <label
                  key={facility.id}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.facilities.includes(facility.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({
                          ...formData,
                          facilities: [...formData.facilities, facility.id],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          facilities: formData.facilities.filter(
                            (f) => f !== facility.id
                          ),
                        });
                      }
                    }}
                    className="w-5 h-5 accent-purple-600"
                  />
                  <span>{facility.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-6">Images</h2>
            <p className="text-sm text-gray-600 mb-4">
              Add pictures of your Hostel or PG in jpg,png formats
            </p>
            <div className="flex flex-wrap gap-4">
              {formData.images.map((img, i) => (
                <div
                  key={i}
                  className="relative w-24 h-24 border-2 border-gray-300 rounded-lg overflow-hidden"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() =>
                      setFormData({
                        ...formData,
                        images: formData.images.filter((_, idx) => idx !== i),
                      })
                    }
                    className="absolute top-1 right-1 w-5 h-5 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button className="w-24 h-24 border-2 border-dashed border-purple-600 rounded-lg flex flex-col items-center justify-center text-purple-600 hover:bg-purple-50">
                <span className="text-3xl">+</span>
                <span className="text-xs">Add files</span>
              </button>
            </div>
          </div>

          {/* Owner Details */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-6">
              Owner details
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Tanguturi veeraham bakaaham panthulu"
                  value={formData.ownerName}
                  onChange={(e) =>
                    setFormData({ ...formData, ownerName: e.target.value })
                  }
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">E-mail ID</label>
                  <button className="text-sm text-purple-600">
                    add new e-mail
                  </button>
                </div>
                <input
                  type="email"
                  placeholder="freechaitanya@jailmail.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Contact info
                </label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm">Phone Number</span>
                    <div className="flex items-center space-x-2 flex-1">
                      <select className="px-3 py-2 border rounded-lg">
                        <option>🇮🇳 +91</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="+91"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="flex-1 px-4 py-2 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm">Alternate Phone Number</span>
                    <div className="flex items-center space-x-2 flex-1">
                      <select className="px-3 py-2 border rounded-lg">
                        <option>🇮🇳 +91</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="+91"
                        value={formData.altPhone}
                        onChange={(e) =>
                          setFormData({ ...formData, altPhone: e.target.value })
                        }
                        className="flex-1 px-4 py-2 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">Address</label>
                  <button className="text-sm text-purple-600">
                    set current location
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="H No 1122 38/7A, random veedhi, veedhi kukka pakkana, maa ooru."
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-purple-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full text-lg font-semibold hover:opacity-90"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// Profile Page
const ProfilePage = ({ onBack, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-purple-600 mb-6 hover:underline"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h1 className="text-2xl font-bold mb-2">Profile</h1>
          <h2 className="text-3xl mb-8">
            Welcome{" "}
            <span className="text-purple-600">
              Tanguturi veeraham bakaaham panthulu
            </span>
            .
          </h2>

          {/* Hostel Card */}
          <div className="border-2 border-gray-200 rounded-2xl p-6 mb-6">
            <p className="text-gray-600 mb-4">
              Free chaitanya parayana boys hostel, maisammaguda, hyderabad.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-semibold hover:opacity-90">
              change / update
            </button>
            <button className="block w-full text-center mt-4 text-red-500 hover:underline">
              Remove this Hostel
            </button>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-6 border-2 border-purple-600 rounded-2xl hover:bg-purple-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Home className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-lg font-semibold">Add new Hostel.</span>
              </div>
              <ChevronRight className="w-6 h-6 text-purple-600" />
            </button>

            <button className="w-full flex items-center justify-between p-6 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <span className="text-lg font-semibold">Update profile</span>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            <button
              onClick={onLogout}
              className="w-full flex items-center justify-between p-6 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                </div>
                <span className="text-lg font-semibold text-red-500">
                  Sign out
                </span>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Home className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="font-bold text-lg leading-none">Hostel</div>
                <div className="font-bold text-lg leading-none">Space</div>
              </div>
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>Mail: hostelspace@gmail.com</li>
              <li className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>/hostelspace</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center space-x-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
              <span>Developer</span>
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>//KoryalaAnilReddy</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>/i_am_anilreddy</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center space-x-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
              <span>Designer</span>
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>/ińst_a_kash</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center">
          <p className="text-sm">© 2024 Hostel Space. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function HostelSpaceApp() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showAuth, setShowAuth] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState(null);

  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
    setShowAuth(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("home");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setShowAuth={setShowAuth}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />

      {showAuth && (
        <AuthModal
          type={showAuth}
          onClose={() => setShowAuth(null)}
          onSuccess={handleAuthSuccess}
          onSwitch={() =>
            setShowAuth(showAuth === "signin" ? "signup" : "signin")
          }
        />
      )}

      <main className="flex-grow">
        {currentPage === "home" && (
          <HomePage
            setCurrentPage={setCurrentPage}
            setSelectedHostel={setSelectedHostel}
          />
        )}
        {currentPage === "details" && selectedHostel && (
          <DetailsPage
            hostel={selectedHostel}
            onBack={() => setCurrentPage("home")}
          />
        )}
        {currentPage === "add-hostel" && (
          <AddHostelPage onBack={() => setCurrentPage("home")} />
        )}
        {currentPage === "profile" && (
          <ProfilePage
            onBack={() => setCurrentPage("home")}
            onLogout={handleLogout}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
