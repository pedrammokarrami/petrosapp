'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function FuturisticHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-futuristic-background-primary via-futuristic-background-secondary to-futuristic-background-elevated relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-500/20 rounded-full blur-xl futuristic-float" />
        <div className="absolute top-40 right-20 w-48 h-48 bg-secondary-500/20 rounded-full blur-xl futuristic-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-accent-500/20 rounded-full blur-xl futuristic-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center space-y-8">
          {/* Hero title with gradient text */}
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-6xl md:text-8xl font-bold text-gradient-primary mb-4">
              Adventurease
            </h1>
            <p className="text-2xl md:text-3xl text-futuristic-text-secondary font-medium">
              Your Futuristic Adventure Companion
            </p>
          </div>

          {/* Hero description */}
          <div className={`transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-lg text-futuristic-text-tertiary max-w-2xl mx-auto leading-relaxed">
              Discover breathtaking trails, track your adventures, and connect with fellow explorers 
              in a cutting-edge platform designed for the modern adventurer.
            </p>
          </div>

          {/* Action buttons */}
          <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-futuristic-primary hover:shadow-glow-md hover-lift text-white px-8 py-4 text-lg font-semibold futuristic-pulse"
              >
                Start Exploring
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary-500 text-primary-500 hover:bg-primary-500/10 px-8 py-4 text-lg font-semibold hover-glow"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Feature cards */}
          <div className={`transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
              <Card className="glass p-6 hover-glow hover-lift border-primary-500/20">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center futuristic-glow">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-futuristic-text-primary">Discover Trails</h3>
                  <p className="text-futuristic-text-secondary">
                    Find amazing hiking trails and outdoor adventures near you with our intelligent recommendation system.
                  </p>
                </div>
              </Card>

              <Card className="glass p-6 hover-glow hover-lift border-secondary-500/20">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-xl flex items-center justify-center futuristic-glow">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-futuristic-text-primary">Track Progress</h3>
                  <p className="text-futuristic-text-secondary">
                    Monitor your fitness journey with detailed analytics and personalized insights from your adventures.
                  </p>
                </div>
              </Card>

              <Card className="glass p-6 hover-glow hover-lift border-accent-500/20">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent-500 to-accent-700 rounded-xl flex items-center justify-center futuristic-glow">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-futuristic-text-primary">Connect</h3>
                  <p className="text-futuristic-text-secondary">
                    Join a community of like-minded adventurers and share your experiences with the world.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Stats section */}
          <div className={`transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient-primary mb-2">10K+</div>
                <div className="text-futuristic-text-secondary">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient-secondary mb-2">50K+</div>
                <div className="text-futuristic-text-secondary">Trails Discovered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient-accent mb-2">1M+</div>
                <div className="text-futuristic-text-secondary">Miles Tracked</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient-primary mb-2">99%</div>
                <div className="text-futuristic-text-secondary">User Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
