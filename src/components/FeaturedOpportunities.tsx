import React from 'react'
import { Clock, DollarSign, Users, ArrowRight, Verified } from 'lucide-react'

const FeaturedOpportunities = () => {
  const opportunities = [
    {
      id: 1,
      title: 'DeFi Protocol Launch Campaign',
      company: 'AquaSwap',
      description: 'Create engaging content for our new automated market maker launch. Looking for Twitter threads, video explainers, and community engagement.',
      reward: '$2,500',
      deadline: '5 days left',
      applicants: 23,
      tags: ['DeFi', 'Content Creation', 'Social Media'],
      verified: true,
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'NFT Collection Promotion',
      company: 'CryptoArt Studios',
      description: 'Promote our upcoming generative art collection across social platforms. Need authentic engagement and community building.',
      reward: '$1,800',
      deadline: '3 days left',
      applicants: 31,
      tags: ['NFT', 'Art', 'Community'],
      verified: true,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'GameFi Beta Testing & Reviews',
      company: 'MetaVerse Games',
      description: 'Test our new play-to-earn game and create honest reviews. Looking for gaming content creators with engaged audiences.',
      reward: '$3,200',
      deadline: '1 week left',
      applicants: 18,
      tags: ['Gaming', 'P2E', 'Reviews'],
      verified: true,
      image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Web3 Education Series',
      company: 'BlockLearn',
      description: 'Create educational content explaining blockchain concepts to newcomers. Multiple content formats needed.',
      reward: '$2,100',
      deadline: '2 weeks left',
      applicants: 27,
      tags: ['Education', 'Web3', 'Content'],
      verified: true,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop'
    }
  ]

  return (
    <section id="opportunities" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Opportunities
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover verified projects looking for authentic creators. All opportunities are backed by smart contracts.
          </p>
        </div>

        {/* Opportunities Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {opportunities.map((opportunity) => (
            <div key={opportunity.id} className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={opportunity.image} 
                  alt={opportunity.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  {opportunity.verified && (
                    <div className="flex items-center px-3 py-1 rounded-full backdrop-blur-sm bg-green-500/20 border border-green-500/30">
                      <Verified className="h-4 w-4 text-green-600 mr-1" />
                      <span className="text-sm font-medium text-green-700">Verified</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{opportunity.title}</h3>
                  <span className="text-lg font-bold text-green-600">{opportunity.reward}</span>
                </div>
                
                <p className="text-gray-700 font-medium mb-2">{opportunity.company}</p>
                <p className="text-gray-600 mb-4 line-clamp-2">{opportunity.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {opportunity.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 rounded-full backdrop-blur-sm bg-purple-500/10 border border-purple-500/20 text-purple-700 text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {opportunity.deadline}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {opportunity.applicants} applicants
                  </div>
                </div>

                {/* Apply Button */}
                <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all flex items-center justify-center">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="px-8 py-4 rounded-xl backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 font-semibold hover:bg-white/30 transition-all">
            View All Opportunities
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedOpportunities
