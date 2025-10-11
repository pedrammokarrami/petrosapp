"use client"

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Gamepad2, 
  Users, 
  Trophy, 
  MessageSquare, 
  Newspaper,
  Plus,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const stats = [
    {
      title: "Active LFG Posts",
      value: "12",
      change: "+3 this week",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Tournaments Joined",
      value: "5",
      change: "2 upcoming",
      icon: Trophy,
      color: "text-yellow-600"
    },
    {
      title: "Chat Messages",
      value: "247",
      change: "+15 today",
      icon: MessageSquare,
      color: "text-green-600"
    },
    {
      title: "News Read",
      value: "23",
      change: "Latest updates",
      icon: Newspaper,
      color: "text-purple-600"
    }
  ]

  const recentActivities = [
    {
      type: "tournament",
      title: "Valorant Championship",
      description: "You joined the tournament",
      time: "2 hours ago",
      icon: Trophy
    },
    {
      type: "lfg",
      title: "CS:GO Team LFG",
      description: "Found 3 players for your team",
      time: "5 hours ago",
      icon: Users
    },
    {
      type: "chat",
      title: "Gaming Lounge",
      description: "New message in your chat room",
      time: "1 day ago",
      icon: MessageSquare
    },
    {
      type: "news",
      title: "New Valorant Agent Released",
      description: "You read the latest news",
      time: "2 days ago",
      icon: Newspaper
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {session.user?.name}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening in your gaming community today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Jump into your favorite activities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full justify-start">
                <Link href="/lfg">
                  <Plus className="mr-2 h-4 w-4" />
                  Create LFG Post
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/tournaments">
                  <Trophy className="mr-2 h-4 w-4" />
                  Join Tournament
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/chat">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Open Chat
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/news">
                  <Newspaper className="mr-2 h-4 w-4" />
                  Read News
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest gaming community interactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="p-2 rounded-lg bg-muted">
                      <activity.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.description}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Featured Content */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Content</h2>
          <Button variant="outline" asChild>
            <Link href="/news">View All</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Top Gaming Trends This Week",
              description: "Discover what's trending in the gaming world",
              category: "News",
              readTime: "5 min read",
              trending: true
            },
            {
              title: "Valorant Tournament Finals",
              description: "Watch the championship match live",
              category: "Tournament",
              readTime: "Live",
              trending: false
            },
            {
              title: "New Game Releases",
              description: "Check out the latest game launches",
              category: "News",
              readTime: "3 min read",
              trending: true
            }
          ].map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                    {item.category}
                  </span>
                  {item.trending && (
                    <TrendingUp className="h-4 w-4 text-orange-500" />
                  )}
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{item.readTime}</span>
                  <Button variant="ghost" size="sm">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
