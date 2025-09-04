import React, { useState } from 'react'
import { Menu, X, Zap, User, Bell } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50">
      <div className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Babylon Creators
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#opportunities" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                Opportunities
              </a>
              <a href="#creators" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                Creators
              </a>
              <a href="#projects" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                Projects
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                How It Works
              </a>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="p-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 transition-all">
                <Bell className="h-5 w-5 text-gray-700" />
              </button>
              <button className="px-4 py-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 transition-all text-gray-700 font-medium">
                Sign In
              </button>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden backdrop-blur-md bg-white/10 border-t border-white/20">
            <div className="px-4 py-4 space-y-4">
              <a href="#opportunities" className="block text-gray-700 hover:text-purple-600 font-medium">
                Opportunities
              </a>
              <a href="#creators" className="block text-gray-700 hover:text-purple-600 font-medium">
                Creators
              </a>
              <a href="#projects" className="block text-gray-700 hover:text-purple-600 font-medium">
                Projects
              </a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-purple-600 font-medium">
                How It Works
              </a>
              <div className="pt-4 border-t border-white/20 space-y-2">
                <button className="w-full px-4 py-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 font-medium">
                  Sign In
                </button>
                <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium shadow-lg">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
