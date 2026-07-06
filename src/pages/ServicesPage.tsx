/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import { Search, Filter, X, LayoutGrid, List, ChevronDown, SlidersHorizontal, Check } from "lucide-react";
import { services, CATEGORIES, ServiceCategory } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import { motion, AnimatePresence } from "motion/react";

type SortOption = "featured" | "price-low" | "price-high" | "az" | "za";

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const filteredServices = useMemo(() => {
    let result = services.filter((s) => {
      const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.desc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(s.category);
      return matchesSearch && matchesCategory;
    });

    // Apply Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => (a.priceValue || 0) - (b.priceValue || 0));
        break;
      case "price-high":
        result.sort((a, b) => (b.priceValue || 0) - (a.priceValue || 0));
        break;
      case "az":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, sortBy]);

  const FilterSidebar = () => (
    <div className="space-y-10">
      {/* Search Section */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Search Services</h3>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue transition-colors" />
          <input 
            type="text"
            placeholder="Search keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all font-medium text-sm text-slate-700"
          />
        </div>
      </div>

      {/* Categories Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Categories</h3>
          {selectedCategories.length > 0 && (
            <button 
              onClick={() => setSelectedCategories([])}
              className="text-[10px] font-bold text-brand-blue hover:underline uppercase"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label 
              key={cat} 
              className="flex items-center group cursor-pointer py-1"
            >
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-md checked:bg-brand-blue checked:border-brand-blue transition-all cursor-pointer"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                />
                <Check className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
              </div>
              <span className={`ml-3 text-sm font-bold transition-colors ${selectedCategories.includes(cat) ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'}`}>
                {cat}
              </span>
              <span className="ml-auto text-[10px] font-bold text-slate-400">
                ({services.filter(s => s.category === cat).length})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Filters */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Quick Links</h3>
        <div className="flex flex-wrap gap-2">
          {["Express Repair", "Warranty Included", "On-site Service"].map(item => (
            <button 
              key={item}
              className="px-3 py-1.5 bg-slate-100 hover:bg-brand-blue/10 hover:text-brand-blue text-slate-500 rounded-lg text-xs font-bold transition-all"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col">
      
      {/* Page Header */}
      <section className="pt-32 pb-12 border-b border-slate-100">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
            <a href="/" className="hover:text-brand-blue transition-colors">Home</a>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-slate-900">Services</span>
          </nav>
          <h1 className="text-4xl font-black text-slate-900">Tech Solutions <span className="text-brand-blue">Catalog</span></h1>
        </div>
      </section>

      <main className="flex-1 bg-slate-50/30">
        <div className="container-custom py-12">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Desktop Sidebar (Left Side) */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-32">
                <div className="bg-white border border-slate-100 rounded-3xl p-6 lg:p-8 shadow-sm">
                  <FilterSidebar />
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between sm:justify-start gap-4">
                  <button 
                    onClick={() => setIsFilterOpen(true)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-black text-slate-700 active:scale-95 transition-transform uppercase tracking-wider"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filters
                  </button>
                  <p className="text-sm font-bold text-slate-500">
                    <span className="text-slate-900">{filteredServices.length}</span> Results
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest hidden md:block">Sort By</span>
                  <div className="relative group flex-1 sm:flex-none">
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="w-full sm:w-48 appearance-none bg-slate-50 border border-slate-200 rounded-xl px-5 py-2.5 pr-10 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue cursor-pointer transition-all"
                    >
                      <option value="featured">Featured First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="az">Name: A-Z</option>
                      <option value="za">Name: Z-A</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Active Tags */}
              <AnimatePresence>
                {selectedCategories.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-wrap gap-2 mb-8"
                  >
                    {selectedCategories.map(cat => (
                      <span 
                        key={cat}
                        className="flex items-center gap-2 bg-brand-blue text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-blue/20"
                      >
                        {cat}
                        <button onClick={() => toggleCategory(cat)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Grid */}
              {filteredServices.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filteredServices.map((s, i) => (
                      <motion.div
                        key={s.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ServiceCard service={s} index={i} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-100 p-20 flex flex-col items-center justify-center text-center shadow-sm">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
                    <Search className="w-10 h-10 text-slate-200" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">No matching services</h3>
                  <p className="text-slate-500 font-medium max-w-sm">We couldn't find any services matching your current filters. Try resetting them.</p>
                  <button 
                    onClick={() => {setSearchQuery(""); setSelectedCategories([]); setSortBy("featured");}}
                    className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[300px] bg-white z-[110] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Filters</h2>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8">
                <FilterSidebar />
              </div>
              <div className="p-6 border-t border-slate-100">
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-brand-blue py-4 rounded-xl text-white font-black text-sm shadow-xl shadow-brand-blue/20"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
