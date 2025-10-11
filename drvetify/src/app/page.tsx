import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Bell, 
  Search, 
  Shield,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  Phone,
  Clock
} from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Heart,
      title: "Pet Profiles",
      description: "Create detailed profiles for your pets with medical records, vaccination history, and important notes."
    },
    {
      icon: MapPin,
      title: "Vet Directory",
      description: "Find trusted veterinarians near you with detailed information, ratings, and reviews from other pet owners."
    },
    {
      icon: Calendar,
      title: "Appointment Booking",
      description: "Schedule appointments with your preferred vets. Get reminders and manage your pet's healthcare schedule."
    },
    {
      icon: Bell,
      title: "Smart Reminders",
      description: "Never miss important dates with automated reminders for vaccinations, checkups, and medications."
    },
    {
      icon: Search,
      title: "Lost & Found",
      description: "Report lost pets and help reunite them with their families. Community-driven pet recovery network."
    },
    {
      icon: Shield,
      title: "Secure Records",
      description: "Keep your pet's medical records safe and accessible. Share with vets when needed."
    }
  ]

  const stats = [
    { label: "Happy Pet Owners", value: "5K+" },
    { label: "Registered Vets", value: "200+" },
    { label: "Successful Reunions", value: "150+" },
    { label: "Cities Covered", value: "25+" }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      pet: "Golden Retriever Owner",
      content: "Drvetify helped me find the perfect vet for Max. The appointment booking system is so convenient!",
      rating: 5
    },
    {
      name: "Mike Chen",
      pet: "Cat Owner",
      content: "The vaccination reminders saved me from missing important shots for Luna. Great app!",
      rating: 5
    },
    {
      name: "Emily Davis",
      pet: "Dog Owner",
      content: "When Buddy went missing, the community helped me find him within 2 days. Amazing support!",
      rating: 5
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Your Pet's Health{' '}
              <span className="bg-gradient-to-r from-brand-300 to-brand-100 bg-clip-text text-transparent">
                Matters
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-100 mb-8 animate-slide-up">
              Connect with trusted veterinarians, manage your pet's health records, and keep your furry friends safe and healthy.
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
                  Find Vets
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
              Everything Your Pet Needs
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From finding the right vet to managing health records, Drvetify provides comprehensive pet care solutions.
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

      {/* How It Works Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Drvetify Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple steps to better pet care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Create Pet Profile",
                description: "Add your pet's information, medical history, and preferences to get personalized recommendations."
              },
              {
                step: "2",
                title: "Find Your Vet",
                description: "Search our directory of verified veterinarians near you, read reviews, and book appointments."
              },
              {
                step: "3",
                title: "Stay Connected",
                description: "Receive reminders, manage appointments, and keep track of your pet's health journey."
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

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Pet Owners Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of happy pet owners who trust Drvetify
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
                    <div className="text-sm text-muted-foreground">{testimonial.pet}</div>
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
            Ready to Give Your Pet the Best Care?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of pet owners who are already using Drvetify to keep their pets healthy and happy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">
                Start Free Trial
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
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about Drvetify
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Is Drvetify free to use?",
                answer: "Yes! Drvetify offers a free tier with basic features. Premium plans include advanced features like priority support and detailed analytics."
              },
              {
                question: "How do I find vets in my area?",
                answer: "Use our vet directory to search by location, specialty, and ratings. You can also filter by services and read reviews from other pet owners."
              },
              {
                question: "Can I book appointments directly?",
                answer: "Yes! You can book appointments directly through the app. You'll receive confirmations and reminders automatically."
              },
              {
                question: "Is my pet's information secure?",
                answer: "Absolutely. We use industry-standard encryption and security measures to protect your pet's health records and personal information."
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
