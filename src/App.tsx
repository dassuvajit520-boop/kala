import React, { useState } from 'react';
import { Search, Home, DollarSign, Bed, MapPin, ArrowUpRight, ChevronDown } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'Buy' | 'Rent'>('Buy');
  const [propertyType, setPropertyType] = useState<'Buy' | 'Rent'>('Buy');

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-[#F5F94D] selection:text-black pb-24">
      {/* Hero Section Container */}
      <div className="p-4 md:p-6">
        <div className="relative min-h-[85vh] flex flex-col">
          {/* Background Container */}
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-slate-900">
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Modern Architecture"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/20 to-slate-900/80"></div>
          </div>

          {/* Navbar */}
          <nav className="relative z-10 flex items-center justify-between px-8 py-6">
            <div className="text-2xl font-medium text-white tracking-tight">Kala</div>
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/90">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="flex items-center hover:text-white transition-colors">
                Property <ChevronDown className="ml-1 w-4 h-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors">About Us</a>
            </div>
            <button className="bg-[#F5F94D] text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e4eb3b] transition-colors">
              Contact Us
            </button>
          </nav>

          {/* Hero Content */}
          <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-12 pb-[280px] sm:pb-[220px] md:pb-32">
            {/* Social Proof */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" />
                <img src="https://i.pravatar.cc/100?img=2" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" />
                <img src="https://i.pravatar.cc/100?img=3" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" />
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-[#F5F94D] flex items-center justify-center text-black z-10">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="text-white/90 text-sm font-medium leading-tight">
                55K+ Customers<br />
                <span className="text-white/70 font-normal">Find their properties</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium text-white leading-[1.1] tracking-tight max-w-4xl mb-6">
              Find Your Perfect<br />Property with Kala
            </h1>
            <p className="text-lg text-white/80 max-w-xl leading-relaxed">
              Buy, sell, or rent properties across the country. We help people find their perfect places fast, easy, and secure.
            </p>
          </div>

          {/* Search Bar */}
          <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 md:px-16 lg:px-24 transform translate-y-1/2 z-20">
            <div className="drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
              {/* Tabs */}
              <div className="bg-white inline-flex rounded-t-2xl px-2 py-2">
                <button 
                  onClick={() => setActiveTab('Buy')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'Buy' ? 'bg-white shadow-sm border border-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  Buy
                </button>
                <button 
                  onClick={() => setActiveTab('Rent')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'Rent' ? 'bg-white shadow-sm border border-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  Rent
                </button>
              </div>

              {/* Search Fields */}
              <div className="bg-white rounded-b-[2rem] rounded-tr-[2rem] p-5 md:p-6 flex flex-col md:flex-row items-center justify-between">
                {/* Location */}
                <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0 md:pr-6">
                  <div className="text-sm font-semibold text-slate-900 mb-1">Location</div>
                  <div className="flex items-center text-slate-500">
                    <Search className="w-4 h-4 mr-2 text-slate-400" />
                    <input type="text" placeholder="Search..." className="w-full bg-transparent outline-none text-sm placeholder:text-slate-400 text-slate-900" />
                  </div>
                </div>

                {/* Property Type */}
                <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0 md:px-6 cursor-pointer group">
                  <div className="text-sm font-semibold text-slate-900 mb-1">Property Type</div>
                  <div className="flex items-center justify-between text-slate-500 group-hover:text-slate-900 transition-colors">
                    <div className="flex items-center">
                      <Home className="w-4 h-4 mr-2 text-slate-400 group-hover:text-slate-600" />
                      <span className="text-sm">Residence</span>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Budget */}
                <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0 md:px-6 cursor-pointer group">
                  <div className="text-sm font-semibold text-slate-900 mb-1">Your Budget</div>
                  <div className="flex items-center justify-between text-slate-500 group-hover:text-slate-900 transition-colors">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2 text-slate-400 group-hover:text-slate-600" />
                      <span className="text-sm">Set Range</span>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="flex-1 w-full py-3 md:py-0 md:px-6 cursor-pointer group">
                  <div className="text-sm font-semibold text-slate-900 mb-1">Bedroom(s)</div>
                  <div className="flex items-center justify-between text-slate-500 group-hover:text-slate-900 transition-colors">
                    <div className="flex items-center">
                      <Bed className="w-4 h-4 mr-2 text-slate-400 group-hover:text-slate-600" />
                      <span className="text-sm">Choose</span>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Search Button */}
                <div className="w-full md:w-auto mt-4 md:mt-0">
                  <button className="w-full md:w-auto bg-[#F5F94D] text-black px-8 py-3 md:py-4 rounded-2xl font-semibold hover:bg-[#e4eb3b] transition-colors flex items-center justify-center">
                    Search Property
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for the overlapping search bar */}
      <div className="h-[280px] sm:h-[220px] md:h-24 lg:h-32"></div>

      {/* New Listings Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-24">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">New Listings</h2>
          <button className="bg-[#F5F94D] text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-[#e4eb3b] transition-colors">
            See All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light Card */}
          <div className="bg-white rounded-[2rem] p-4 flex flex-col sm:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Villa" 
              className="w-full sm:w-48 h-48 object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 py-2 pr-4 w-full">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">The New Spring Villa</h3>
              <div className="flex items-center text-slate-500 text-sm mb-6">
                <MapPin className="w-4 h-4 mr-1" />
                Kamawa City
              </div>
              <div className="text-2xl font-semibold text-slate-900 mt-auto">
                $ 455,000
              </div>
            </div>
          </div>

          {/* Dark Card */}
          <div className="bg-[#1A1A1A] rounded-[2rem] p-4 flex flex-col sm:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Modern House" 
              className="w-full sm:w-48 h-48 object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 py-2 pr-4 w-full">
              <h3 className="text-xl font-semibold text-white mb-2">The River Side</h3>
              <div className="flex items-center text-slate-400 text-sm mb-6">
                <MapPin className="w-4 h-4 mr-1" />
                Northam Satora
              </div>
              <div className="text-2xl font-semibold text-white mt-auto">
                $ 495,000
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property List Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Property List</h2>
          <button className="bg-[#F5F94D] text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-[#e4eb3b] transition-colors">
            See All
          </button>
        </div>

        {/* Toggle */}
        <div className="inline-flex bg-[#1A1A1A] rounded-full p-1 mb-10">
          <button 
            onClick={() => setPropertyType('Buy')}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${propertyType === 'Buy' ? 'bg-[#F5F94D] text-black' : 'text-white hover:text-white/80'}`}
          >
            Buy Property
          </button>
          <button 
            onClick={() => setPropertyType('Rent')}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${propertyType === 'Rent' ? 'bg-[#F5F94D] text-black' : 'text-white hover:text-white/80'}`}
          >
            Rent Property
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Property 1 */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[2rem] mb-4 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Lily Residence" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Lily Residence</h3>
                <div className="flex items-center text-slate-500 text-sm">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  South Harbana
                </div>
              </div>
              <div className="text-lg font-semibold text-slate-900">
                $ 470,000
              </div>
            </div>
          </div>

          {/* Property 2 */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[2rem] mb-4 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Grand Hill Residence" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Grand Hill Residence</h3>
                <div className="flex items-center text-slate-500 text-sm">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  Central Harbana
                </div>
              </div>
              <div className="text-lg font-semibold text-slate-900">
                $ 340,000
              </div>
            </div>
          </div>

          {/* Property 3 */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[2rem] mb-4 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="New Lake Residence" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">New Lake Residence</h3>
                <div className="flex items-center text-slate-500 text-sm">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  Northern Lake
                </div>
              </div>
              <div className="text-lg font-semibold text-slate-900">
                $ 450,000
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
