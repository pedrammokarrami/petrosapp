import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Gamepad2, 
  Users, 
  Trophy, 
  MessageSquare, 
  Newspaper, 
  Star,
  CheckCircle,
  ArrowRight,
  Shield,
  Zap
} from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Users,
      title: "LFG Board",
      description: "Find gaming groups for your favorite games. Connect with players who share your schedule and skill level."
    },
    {
      icon: Trophy,
      title: "Tournaments",
      description: "Join competitive tournaments or create your own. Track brackets, manage participants, and compete for prizes."
    },
    {
      icon: MessageSquare,
      title: "Real-time Chat",
      description: "Chat with your gaming community in real-time. Create rooms for specific games or tournaments."
    },
    {
      icon: Newspaper,
      title: "Gaming News",
      description: "Stay updated with the latest gaming news from your favorite games and developers."
    },
    {
      icon: Shield,
      title: "Safe Community",
      description: "Moderated chat and community guidelines ensure a safe and welcoming environment for all gamers."
    },
    {
      icon: Zap,
      title: "Fast & Reliable",
      description: "Built for performance with real-time updates and seamless gaming community interactions."
    }
  ]

  const stats = [
    { label: "Active Gamers", value: "10K+" },
    { label: "Tournaments", value: "500+" },
    { label: "Games Supported", value: "50+" },
    { label: "Countries", value: "30+" }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-brand-300 to-brand-100 bg-clip-text text-transparent">
                Aigameria
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-100 mb-8 animate-slide-up">
              The ultimate gaming community platform. Connect, compete, and create memories with gamers worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button size="lg" asChild className="bg-white text-brand-900 hover:bg-brand-50">
                <Link href="/auth/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-brand-300 text-white hover:bg-brand-600">
                <Link href="/dashboard">
                  View Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for Gaming Community
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From finding gaming groups to hosting tournaments, Aigameria provides all the tools you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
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
            Ready to Join the Gaming Revolution?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of gamers who have already found their perfect gaming community on Aigameria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">
                Create Free Account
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

      {/* Testimonials Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Gamers Are Saying
            </h2>
            <p className="text-xl text-muted-foreground">
              Join the community that's changing how gamers connect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Alex Chen",
                game: "Valorant Player",
                content: "Aigameria helped me find my perfect team. We've been playing together for 6 months now!",
                rating: 5
              },
              {
                name: "Sarah Johnson",
                game: "League of Legends",
                content: "The tournament system is amazing. I've organized 3 tournaments and they all went smoothly.",
                rating: 5
              },
              {
                name: "Mike Rodriguez",
                game: "CS:GO Player",
                content: "Real-time chat and LFG features are exactly what I needed. Highly recommended!",
                rating: 5
              }
            ].map((testimonial, index) => (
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
                    <div className="text-sm text-muted-foreground">{testimonial.game}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              Everything you need to know about Aigameria
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Is Aigameria free to use?",
                answer: "Yes! Aigameria offers a free tier with access to LFG board, basic chat, and community features. Premium features are available for tournament hosting and advanced analytics."
              },
              {
                question: "What games are supported?",
                answer: "We support over 50 popular games including Valorant, League of Legends, CS:GO, Dota 2, Fortnite, and many more. You can also request support for your favorite game."
              },
              {
                question: "How do I create a tournament?",
                answer: "Simply go to the Tournaments page, click 'Create Tournament', fill in the details, and invite participants. Our system will handle bracket generation and management."
              },
              {
                question: "Is my data secure?",
                answer: "Absolutely. We use industry-standard encryption and security measures to protect your data. Your privacy is our priority."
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
