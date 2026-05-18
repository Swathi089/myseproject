import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { SERVICE_CATEGORIES, SERVICE_TYPES, Service } from '../../utils/mockData';
import { Search, Star, MapPin, ArrowLeft, Filter, ChevronDown, Loader2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';
const ITEMS_PER_PAGE = 18;

export default function BrowseServices() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [topServices, setTopServices] = useState<Service[]>([]);
  const [totalServices, setTotalServices] = useState(0);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [subcategoryFilter, setSubcategoryFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [sortBy, setSortBy] = useState('highest_rated');
  const [loading, setLoading] = useState(true);

  const categories = useMemo(() => Object.keys(SERVICE_CATEGORIES), []);
  const subcategories = useMemo(() => {
    if (!categoryFilter) {
      return SERVICE_TYPES;
    }
    return SERVICE_CATEGORIES[categoryFilter] || [];
  }, [categoryFilter]);

  const hasMore = services.length < totalServices;

  const buildQueryParams = (pageNumber = 1) => {
    const params = new URLSearchParams();

    if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
    if (categoryFilter) params.set('category', categoryFilter);
    if (subcategoryFilter) params.set('subcategory', subcategoryFilter);
    if (locationFilter.trim()) params.set('location', locationFilter.trim());
    if (minPrice.trim()) params.set('minPrice', minPrice);
    if (maxPrice.trim()) params.set('maxPrice', maxPrice);
    if (minRating) params.set('minRating', minRating);
    if (availabilityFilter) params.set('availability', availabilityFilter);
    if (experienceFilter) params.set('minExperience', experienceFilter);

    params.set('sortBy', sortBy);
    params.set('page', String(pageNumber));
    params.set('limit', String(ITEMS_PER_PAGE));

    return params.toString();
  };

  const fetchServices = async (pageNumber = 1, append = false) => {
    setLoading(true);
    try {
      const query = buildQueryParams(pageNumber);
      const response = await fetch(`${API_BASE_URL}/services?${query}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        console.error('Failed to fetch services:', result.message || response.statusText);
        return;
      }

      setServices((current) => (append ? [...current, ...result.services] : result.services));
      setTotalServices(result.total || 0);
      setPage(pageNumber);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTopServices = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/services?sortBy=most_popular&limit=6`);
      const result = await response.json();
      if (response.ok && result.success) {
        setTopServices(result.services);
      }
    } catch (error) {
      console.error('Error loading top services:', error);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery), 250);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchTopServices();
    fetchServices(1, false);
  }, [user]);

  useEffect(() => {
    if (!user) return;
    fetchServices(1, false);
  }, [debouncedSearch, categoryFilter, subcategoryFilter, locationFilter, minPrice, maxPrice, minRating, availabilityFilter, experienceFilter, sortBy, user]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setSubcategoryFilter('');
    setLocationFilter('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    setExperienceFilter('');
    setAvailabilityFilter('');
    setSortBy('highest_rated');
  };

  const handleLoadMore = () => {
    if (hasMore) {
      fetchServices(page + 1, true);
    }
  };

  const activeFilterCount = [
    searchQuery,
    categoryFilter,
    subcategoryFilter,
    locationFilter,
    minPrice,
    maxPrice,
    minRating,
    availabilityFilter,
    experienceFilter
  ].filter(Boolean).length;

  const visibleServices = services;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="mb-4 lg:mb-0">
                  <button
                    onClick={() => navigate('/customer/dashboard')}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Back to Dashboard
                  </button>
                </div>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-3xl bg-pink-600 flex items-center justify-center text-white text-2xl font-bold shadow-sm">S</div>
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-pink-600">Servease Marketplace</p>
                  <h1 className="mt-2 text-4xl font-semibold text-slate-900">Find the best local services instantly</h1>
                </div>
              </div>
              <p className="text-base text-slate-600 leading-7">Browse verified local providers, compare prices, and book with confidence across home repair, beauty, fitness, events, education, and delivery.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {categories.slice(0, 7).map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-pink-500 hover:text-pink-700"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 self-stretch rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div>
                <p className="text-sm text-slate-500">Services available</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{totalServices}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Active filters</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{activeFilterCount}</p>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-100"
              >
                Reset filters
              </button>
            </div>
          </div>
        </div>
      </header>

      {topServices.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Top rated picks</p>
                <h2 className="text-2xl font-semibold text-slate-900">Recommended services</h2>
              </div>
              <p className="text-sm text-slate-500">Popular providers selected from the marketplace.</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => navigate(`/customer/service/${service.id}`)}
                  className="group rounded-3xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-pink-500 hover:bg-white"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="h-14 w-14 overflow-hidden rounded-full bg-slate-200">
                      <img
                        src={service.providerProfileImage || service.image}
                        alt={service.providerName}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{service.providerName}</p>
                      <p className="text-sm text-slate-500">{service.category}</p>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
                    <span>{service.location}</span>
                    <span>
                      <Star className="inline h-4 w-4 text-yellow-500" /> {service.rating.toFixed(1)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
          <aside className="space-y-6 xl:sticky xl:top-6 self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Filter className="w-5 h-5 text-slate-500" />
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Search & Filters</h2>
                  <p className="text-sm text-slate-500">Refine results across categories, location, price, rating, and availability.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search services or providers"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Category</label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => {
                      setCategoryFilter(e.target.value);
                      setSubcategoryFilter('');
                    }}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Subcategory</label>
                  <select
                    value={subcategoryFilter}
                    onChange={(e) => setSubcategoryFilter(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  >
                    <option value="">All Subcategories</option>
                    {subcategories.map((subcategory) => (
                      <option key={subcategory} value={subcategory}>{subcategory}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Location</label>
                  <input
                    type="text"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    placeholder="City or area"
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Min price</label>
                    <input
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                      placeholder="₹0"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Max price</label>
                    <input
                      type="number"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                      placeholder="₹5000"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Min rating</label>
                    <select
                      value={minRating}
                      onChange={(e) => setMinRating(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                    >
                      <option value="">Any</option>
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <option key={rating} value={rating}>{rating} stars & up</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Experience</label>
                    <select
                      value={experienceFilter}
                      onChange={(e) => setExperienceFilter(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                    >
                      <option value="">Any</option>
                      {[1, 2, 3, 4, 5, 7, 10, 12, 15].map((value) => (
                        <option key={value} value={value}>{value}+ years</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Availability</label>
                  <select
                    value={availabilityFilter}
                    onChange={(e) => setAvailabilityFilter(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  >
                    <option value="">Any</option>
                    <option value="Available now">Available now</option>
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="Weekdays">Weekdays only</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('');
                    setSubcategoryFilter('');
                    setLocationFilter('');
                    setMinPrice('');
                    setMaxPrice('');
                    setMinRating('');
                    setExperienceFilter('');
                    setAvailabilityFilter('');
                    setSortBy('highest_rated');
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
                >
                  Reset filters
                </button>
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Showing</p>
                  <h2 className="text-2xl font-semibold text-slate-900">{totalServices} services available</h2>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="text-sm text-slate-500">Sort by</div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  >
                    <option value="highest_rated">Highest Rated</option>
                    <option value="lowest_price">Lowest Price</option>
                    <option value="highest_price">Highest Price</option>
                    <option value="most_popular">Most Popular</option>
                    <option value="recently_added">Recently Added</option>
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="animate-pulse space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
                    <div className="h-52 rounded-3xl bg-slate-200" />
                    <div className="space-y-3">
                      <div className="h-4 w-3/5 rounded-full bg-slate-200" />
                      <div className="h-4 w-2/5 rounded-full bg-slate-200" />
                      <div className="h-4 w-full rounded-full bg-slate-200" />
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-10 rounded-2xl bg-slate-200" />
                        <div className="h-10 rounded-2xl bg-slate-200" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : services.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {visibleServices.map((service) => (
                  <div
                    key={service.id}
                    className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                    onClick={() => navigate(`/customer/service/${service.id}`)}
                  >
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-4 py-3 text-white">
                        <p className="text-sm uppercase tracking-[0.16em] text-slate-200">{service.category}</p>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                      </div>
                    </div>
                    <div className="space-y-4 p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-3 py-1 text-xs font-medium text-pink-700">{service.subcategory}</span>
                        <span className="inline-flex items-center gap-1 text-sm text-slate-500">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {service.rating.toFixed(1)}
                        </span>
                      </div>

                      <p className="text-base font-semibold text-slate-900">{service.providerName}</p>
                      <p className="text-sm text-slate-600 line-clamp-2">{service.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {service.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">{tag}</span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                          <img
                            src={service.providerProfileImage || service.image}
                            alt={service.providerName}
                            className="h-8 w-8 rounded-full object-cover"
                          />
                          <span>{service.location}</span>
                        </div>
                        <span>{service.experience}+ yrs</span>
                      </div>

                      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4 text-sm text-slate-700">
                        <div>
                          <p className="text-xs uppercase text-slate-500">Starting</p>
                          <p className="text-lg font-semibold text-slate-900">₹{service.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs uppercase text-slate-500">Duration</p>
                          <p className="text-sm text-slate-900">{service.estimatedDuration}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/customer/service/${service.id}`);
                        }}
                        className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                      >
                        View details
                        <ChevronDown className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center">
                <Filter className="mx-auto mb-4 h-12 w-12 text-slate-400" />
                <h2 className="text-2xl font-semibold text-slate-900">No services found</h2>
                <p className="mt-3 text-slate-500">Try adjusting your filters or search terms to discover available services.</p>
              </div>
            )}

            {!loading && hasMore && (
              <div className="flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/5 transition hover:bg-slate-800"
                >
                  Load more services
                  <Loader2 className="h-4 w-4 animate-spin" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
