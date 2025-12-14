import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { getBlogPosts, getCategories } from "@/lib/blog-posts"

export const metadata: Metadata = {
  title: "Juwa777 Blog - Guides, Tips & Strategies | JuwaGame",
  description:
    "Read the latest Juwa777 guides, tips, and strategies. Learn how to download the app, win at slots, master fish games, and maximize bonuses.",
  keywords: "juwa777 blog, juwa777 guides, juwa777 tips, juwa777 strategies, online casino blog",
  openGraph: {
    title: "Juwa777 Blog - Expert Guides & Tips",
    description: "Latest guides, tips, and strategies for Juwa777 casino gaming.",
    type: "website",
  },
}

export default function BlogPage() {
  const posts = getBlogPosts()
  const categories = getCategories()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Juwa777 Blog</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Expert guides, winning strategies, and the latest tips for playing Juwa777 casino games
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-8 border-b border-border/40">
        <div className="flex flex-wrap gap-2 justify-center">
          <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary/50">
            All Posts
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="cursor-pointer hover:bg-primary/10 hover:border-primary/50"
            >
              {category}
            </Badge>
          ))}
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full bg-card border-border/40 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-primary/10 text-primary border-primary/20">{post.category}</Badge>
                  </div>
                  <CardTitle className="text-xl text-balance hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
