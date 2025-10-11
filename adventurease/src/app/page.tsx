import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FuturisticHero } from '@/components/futuristic-hero'
import { 
  Mountain, 
  Map, 
  Compass, 
  Camera, 
  Calendar,
  Backpack,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Clock,
  TrendingUp
} from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Mountain,
      title: "Trail Database",
      description: "Discover thousands of hiking trails with detailed information, difficulty ratings, and community reviews."
    },
    {
      icon: Map,
      title: "Interactive Maps",
      description: "Explore trails with detailed maps, elevation profiles, and real-time navigation assistance."
    },
    {
      icon: Compass,
      title: "GPX Upload & Analysis",
      description: "Upload your GPX files to analyze your hikes, track progress, and share your adventures."
    },
    {
      icon: Calendar,
      title: "Trip Planner",
      description: "Plan multi-day hiking trips with trail combinations, gear checklists, and itinerary management."
    },
    {
      icon: Backpack,
      title: "Gear Checklists",
      description: "Organize your gear with customizable checklists for different types of adventures and weather conditions."
    },
    {
      icon: Camera,
      title: "Community Gallery",
      description: "Share photos from your adventures and discover new trails through community contributions."
    }
  ]

  const stats = [
    { label: "Trails Discovered", value: "10K+" },
    { label: "Adventures Planned", value: "5K+" },
    { label: "GPX Files Uploaded", value: "2K+" },
    { label: "Happy Hikers", value: "3K+" }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      adventure: "Mountain Hiker",
      content: "Adventurease helped me discover amazing trails I never knew existed. The GPX analysis features are incredible!",
      rating: 5
    },
    {
      name: "Mike Chen",
      adventure: "Backpacker",
      content: "The trip planner made organizing my week-long backpacking trip so much easier. Love the gear checklists!",
      rating: 5
    },
    {
      name: "Emily Davis",
      adventure: "Trail Runner",
      content: "Being able to upload my GPX files and see detailed stats has improved my training significantly.",
      rating: 5
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Futuristic Hero Section */}
      <FuturisticHero />

      {/* Stats Section */}
      <section className="py-16 glass">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient-primary mb-2 futuristic-pulse">
                  {stat.value}
                </div>
                <div className="text-futuristic-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-futuristic-text-primary">
              Everything You Need for Adventure
            </h2>
            <p className="text-xl text-futuristic-text-secondary max-w-2xl mx-auto">
              From discovering new trails to planning epic adventures, Adventurease provides comprehensive tools for outdoor enthusiasts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass hover-glow hover-lift border-primary-500/20">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 futuristic-glow">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl text-futuristic-text-primary">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-futuristic-text-secondary">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Adventurease Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple steps to your next adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Discover Trails",
                description: "Browse our extensive database of hiking trails with detailed information, photos, and reviews from the community."
              },
              {
                step: "2",
                title: "Plan Your Trip",
                description: "Create detailed trip plans with multiple trails, gear checklists, and shareable itineraries."
              },
              {
                step: "3",
                title: "Track & Share",
                description: "Upload GPX files from your adventures, analyze your performance, and share your experiences."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trail Highlights Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Trails
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover some of the most popular trails in our database
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Mountain Peak Trail",
                location: "Sierra Nevada, CA",
                difficulty: "Hard",
                distance: "12.5 km",
                elevation: "1,200m",
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
                features: ["Summit Views", "Wildlife", "Challenging"]
              },
              {
                name: "Forest Loop Trail",
                location: "Pacific Northwest",
                difficulty: "Moderate",
                distance: "8.2 km",
                elevation: "450m",
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
                features: ["Waterfalls", "Old Growth", "Family Friendly"]
              },
              {
                name: "Coastal Path",
                location: "Big Sur, CA",
                difficulty: "Easy",
                distance: "5.8 km",
                elevation: "150m",
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
                features: ["Ocean Views", "Wildflowers", "Accessible"]
              }
            ].map((trail, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 text-black px-2 py-1 rounded-full text-xs font-medium">
                      {trail.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">{trail.name}</h3>
                    <p className="text-sm opacity-90">{trail.location}</p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(trail.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                      ))}
                      <span className="text-sm text-muted-foreground ml-1">{trail.rating}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {trail.distance} • {trail.elevation}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {trail.features.map((feature, i) => (
                      <span key={i} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full">
                    View Trail
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Adventurers Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of outdoor enthusiasts who trust Adventurease
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.adventure}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of adventurers who are already discovering new trails and planning epic trips with Adventurease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">
                Start Free Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/pricing">
                View Pricing
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about Adventurease
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Is Adventurease free to use?",
                answer: "Yes! Adventurease offers a free tier with access to trail database, basic trip planning, and GPX upload. Premium features include advanced analytics and unlimited trip storage."
              },
              {
                question: "How do I upload GPX files?",
                answer: "Simply go to your dashboard, click 'Upload GPX', and select your file. We'll automatically analyze your data and provide detailed statistics about your adventure."
              },
              {
                question: "Can I share my trips with others?",
                answer: "Absolutely! You can create shareable links for your trips, making it easy to share your adventures with friends and family."
              },
              {
                question: "Are the trail maps accurate?",
                answer: "We work with multiple data sources and community contributions to ensure trail information is as accurate as possible. Users can also report updates and corrections."
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
