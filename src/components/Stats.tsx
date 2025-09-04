import React from 'react'
import { DollarSign, Users, Briefcase, Star } from 'lucide-react'

const Stats = () => {
  const stats = [
    {
      icon: DollarSign,
      value: '$2.4M+',
      label: 'Total Rewards Distributed',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: Users,
      value: '15K+',
      label: 'Active Creators',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Briefcase,
      value: '850+',
      label: 'Projects Launched',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Star,
      value: '4.9/5',
      label: 'Average Rating',
      color: 'from-yellow-400 to-orange-500'
    }
  ]

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 mx-auto shadow-lg`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
