import React from 'react'
import { Search, FileText, Zap, DollarSign } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: 'Discover Opportunities',
      description: 'Browse verified projects looking for authentic creators. Filter by category, reward amount, and timeline.',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'Submit Proposals',
      description: 'Apply with your portfolio and creative approach. Projects review applications and select the best fit.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Create & Deliver',
      description: 'Work on approved projects with clear milestones. Track progress and communicate through our platform.',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: DollarSign,
      title: 'Get Paid Automatically',
      description: 'Smart contracts release payments when milestones are met. No delays, no disputes, just fair compensation.',
      color: 'from-yellow-400 to-orange-500'
    }
  ]

  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, transparent process powered by blockchain technology for maximum trust and efficiency.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent transform translate-x-4 z-0"></div>
              )}
              
              {/* Step Card */}
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all relative z-10">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <step.icon className="h-8 w-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of creators and projects already building the future of authentic Web3 engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg">
                Join as Creator
              </button>
              <button className="px-8 py-4 rounded-xl backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 font-semibold hover:bg-white/30 transition-all">
                Post a Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
