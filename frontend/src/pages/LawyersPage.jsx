import { useState, useEffect, useRef } from "react";
import { ChevronDown, Search, MapPin, X } from "lucide-react";
import lawyers from "../data/lawyers";
import { cityList, languageList, categoryList } from "../data/filters";

// Custom SearchableDropdown Component
function SearchableDropdown({
  options,
  value,
  onChange,
  placeholder,
  icon: Icon,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-3 rounded-lg border border-neutral-300 bg-white text-left flex items-center justify-between hover:border-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-black/10"
      >
        <span className="flex items-center gap-2">
          {Icon && <Icon size={16} className="text-neutral-500" />}
          <span
            className={
              value === "All" ? "text-neutral-500" : "text-neutral-900"
            }
          >
            {value === "All" ? placeholder : value}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`text-neutral-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-neutral-200 rounded-lg shadow-lg z-[9999] max-h-64 overflow-hidden">
          <div className="p-2 border-b border-neutral-100">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                placeholder={`Search ${placeholder.toLowerCase()}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-200 rounded focus:outline-none focus:ring-2 focus:ring-black/10"
                autoFocus
              />
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                  className={`w-full px-4 py-2 text-left hover:bg-blue-50 hover:text-blue-700 transition-colors ${
                    value === option
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : ""
                  }`}
                >
                  {option}
                </button>
              ))
            ) : (
              <div className="px-4 py-2 text-neutral-500 text-sm">
                No results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Pincode Input Component
function PincodeInput({ onLocationDetected, shouldClear, onClearComplete }) {
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Clear pincode when shouldClear prop changes to true
  useEffect(() => {
    if (shouldClear) {
      setPincode("");
      setError("");
      onClearComplete();
    }
  }, [shouldClear, onClearComplete]);

  const validateAndFetchLocation = async (code) => {
    if (code.length !== 6 || !/^\d{6}$/.test(code)) {
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Using India Post API for pincode lookup
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${code}`
      );
      const data = await response.json();

      if (data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
        const location = data[0].PostOffice[0];
        const city = location.District;

        // Check if the city exists in our city list
        const matchingCity = cityList.find(
          (c) =>
            c.toLowerCase().includes(city.toLowerCase()) ||
            city.toLowerCase().includes(c.toLowerCase())
        );

        if (matchingCity && matchingCity !== "All") {
          onLocationDetected(
            matchingCity,
            `${location.Name}, ${location.District}, ${location.State}`
          );
        } else {
          setError(`Location found: ${city}, but not in our service area`);
        }
      } else {
        setError("Invalid pincode or location not found");
      }
    } catch (err) {
      setError("Failed to fetch location. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setPincode(value);

    if (value.length === 6) {
      validateAndFetchLocation(value);
    } else {
      setError("");
    }
  };

  const clearPincode = () => {
    setPincode("");
    setError("");
    onLocationDetected("All", "");
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <MapPin
            size={16}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500"
          />
          <input
            type="text"
            placeholder="Enter pincode (e.g., 400001)"
            value={pincode}
            onChange={handlePincodeChange}
            className="w-full pl-9 pr-10 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10 hover:border-neutral-400 transition-colors"
          />
          {(pincode || loading) && (
            <button
              onClick={clearPincode}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              disabled={loading}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-neutral-300 border-t-neutral-600 rounded-full animate-spin" />
              ) : (
                <X size={16} />
              )}
            </button>
          )}
        </div>
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function LawyersPage() {
  const [language, setLanguage] = useState("All");
  const [city, setCity] = useState("All");
  const [category, setCategory] = useState("All");
  const [detectedLocation, setDetectedLocation] = useState("");
  const [clearPincode, setClearPincode] = useState(false);

  const handleLocationDetected = (detectedCity, locationName) => {
    setCity(detectedCity);
    setDetectedLocation(locationName);
  };

  const filteredLawyers = lawyers.filter((lawyer) => {
    const matchesLanguage =
      language === "All" || lawyer.languages.includes(language);
    const matchesCity = city === "All" || lawyer.city === city;
    const matchesCategory = category === "All" || lawyer.category === category;
    return matchesLanguage && matchesCity && matchesCategory;
  });

  const clearAllFilters = () => {
    setLanguage("All");
    setCity("All");
    setCategory("All");
    setDetectedLocation("");
    setClearPincode(true);
  };

  const handlePincodeClearComplete = () => {
    setClearPincode(false);
  };

  return (
    <div className="bg-gradient-to-br from-stone-200 to-stone-300 min-h-screen p-6 font-sans text-neutral-900">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-8 text-center">
          Browse Verified Lawyers
        </h1>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-md border border-neutral-200 rounded-xl shadow-sm p-6 mb-10 relative z-10">
          {/* Pincode Input */}
          <div className="mb-6">
            <label className="text-sm font-medium block mb-2">
              Find by Location
            </label>
            <PincodeInput
              onLocationDetected={handleLocationDetected}
              shouldClear={clearPincode}
              onClearComplete={handlePincodeClearComplete}
            />
            {detectedLocation && (
              <p className="mt-2 text-xs text-green-600 flex items-center gap-1">
                <MapPin size={12} />
                Location detected: {detectedLocation}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {/* Language Filter */}
            <div>
              <label className="text-sm font-medium block mb-2">Language</label>
              <SearchableDropdown
                options={languageList}
                value={language}
                onChange={setLanguage}
                placeholder="Select Language"
              />
            </div>

            {/* City Filter */}
            <div>
              <label className="text-sm font-medium block mb-2">City</label>
              <SearchableDropdown
                options={cityList}
                value={city}
                onChange={setCity}
                placeholder="Select City"
                icon={MapPin}
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-sm font-medium block mb-2">
                Lawyer Type
              </label>
              <SearchableDropdown
                options={categoryList}
                value={category}
                onChange={setCategory}
                placeholder="Select Practice Area"
              />
            </div>
          </div>

          {/* Active Filters & Clear Button */}
          {(language !== "All" || city !== "All" || category !== "All") && (
            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <div className="flex flex-wrap gap-2">
                {language !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm">
                    Language: {language}
                    <button
                      onClick={() => setLanguage("All")}
                      className="hover:text-neutral-900"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {city !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm">
                    City: {city}
                    <button
                      onClick={() => setCity("All")}
                      className="hover:text-neutral-900"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {category !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm">
                    Type: {category}
                    <button
                      onClick={() => setCategory("All")}
                      className="hover:text-neutral-900"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
              </div>
              <button
                onClick={clearAllFilters}
                className="text-sm text-neutral-600 hover:text-neutral-900 underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-neutral-600">
            Showing {filteredLawyers.length} lawyer
            {filteredLawyers.length !== 1 ? "s" : ""}
            {(language !== "All" || city !== "All" || category !== "All") &&
              " matching your criteria"}
          </p>
        </div>

        {/* Lawyer Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLawyers.length > 0 ? (
            filteredLawyers.map((lawyer) => (
              <div
                key={lawyer.id}
                className="group bg-white/80 backdrop-blur-md border border-neutral-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={lawyer.photo}
                    alt={lawyer.name}
                    className="w-16 h-16 rounded-full object-cover border border-neutral-300 shadow-sm"
                  />
                  <div>
                    <h2 className="text-lg font-semibold group-hover:text-black transition-colors">
                      {lawyer.name}
                    </h2>
                    <p className="text-sm text-neutral-600 flex items-center gap-1">
                      <MapPin size={12} />
                      {lawyer.city} · {lawyer.category}
                    </p>
                  </div>
                </div>

                <div className="text-sm space-y-1 text-neutral-700">
                  <p>
                    <span className="font-medium">Languages:</span>{" "}
                    {lawyer.languages.join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Experience:</span>{" "}
                    {lawyer.experience} yrs
                  </p>
                  <p>
                    <span className="font-medium">Fees:</span> ₹{lawyer.fees}
                  </p>
                </div>

                <button
                  className="mt-5 inline-block text-sm bg-black text-white px-5 py-2 rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
                  onClick={() =>
                    console.log(`View profile for lawyer ${lawyer.id}`)
                  }
                >
                  View Profile
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
                <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-neutral-500" />
                </div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  No lawyers found
                </h3>
                <p className="text-neutral-600 mb-4">
                  Try adjusting your filters or search in a different location.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="text-sm bg-black text-white px-4 py-2 rounded-full hover:bg-neutral-800 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LawyersPage;
