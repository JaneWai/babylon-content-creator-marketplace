import React from 'react'
import { ArrowRight, Shield, TrendingUp, Users } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 mb-8">
            <Shield className="h-4 w-4 text-purple-600 mr-2" />
            <span className="text-sm font-medium text-gray-700">Secured by Babylon Genesis</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Connect Projects with
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent block">
              Authentic Creators
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            A trusted Web3 marketplace where projects find genuine engagement and creators discover 
            verified opportunities with transparent, on-chain rewards.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center">
              Start Creating
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="px-8 py-4 rounded-xl backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 font-semibold hover:bg-white/30 transition-all">
              Post a Project
            </button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Engagement</h3>
              <p className="text-gray-600">On-chain tracking ensures authentic interactions and prevents bot manipulation</p>
            </div>

            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center mb-4 mx-auto">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payments</h3>
              <p className="text-gray-600">Smart contracts ensure creators get paid automatically when milestones are met</p>
            </div>

            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center mb-4 mx-auto">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Network</h3>
              <p className="text-gray-600">Curated community of legitimate projects and verified content creators</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
