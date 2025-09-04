import React from 'react'
import { Zap, Twitter, Github, MessageCircle, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-xl">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Babylon Creators
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                Connecting authentic creators with legitimate Web3 projects through transparent, on-chain rewards.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="p-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 transition-all">
                  <Twitter className="h-5 w-5 text-gray-700" />
                </a>
                <a href="#" className="p-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 transition-all">
                  <Github className="h-5 w-5 text-gray-700" />
                </a>
                <a href="#" className="p-2 rounded-lg backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 transition-all">
                  <MessageCircle className="h-5 w-5 text-gray-700" />
                </a>
              </div>
            </div>

            {/* For Creators */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">For Creators</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-purple-600 transition-colors">Browse Opportunities</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Creator Guidelines</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Payment Terms</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Success Stories</a></li>
              </ul>
            </div>

            {/* For Projects */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">For Projects</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-purple-600 transition-colors">Post a Project</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Verification Process</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Smart Contracts</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Case Studies</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-purple-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Community</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2024 Babylon Creators. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
