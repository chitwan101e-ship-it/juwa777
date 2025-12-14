import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getBlogPost, getBlogPosts } from "@/lib/blog-posts"
import { SchemaMarkup } from "@/components/schema-markup"

export async function generateStaticParams() {
  const posts = getBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPost(params.slug)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: `${post.title} | Juwa777 Blog`,
    description: post.excerpt,
    keywords: `${post.title}, ${post.category}, juwa777, online casino`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  const faqSchema = post.content.faq
    ? post.content.faq.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      }))
    : []

  return (
    <>
      <SchemaMarkup
        type="article"
        data={{
          title: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
        }}
      />
      {post.content.faq && post.content.faq.length > 0 && (
        <SchemaMarkup type="faqPage" data={{ questions: faqSchema }} />
      )}

      <div className="flex flex-col">
        {/* Header */}
        <section className="border-b border-border/40 bg-card">
          <div className="container py-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
            <div className="max-w-4xl">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">{post.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">{post.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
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
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="container py-12 md:py-16">
          <article className="mx-auto max-w-4xl space-y-8">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-muted-foreground">{post.content.introduction}</p>
            </div>

            {/* Sections */}
            {post.content.sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">{section.heading}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{section.content}</p>
              </div>
            ))}

            {/* CTA */}
            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 my-12">
              <CardContent className="pt-8 pb-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Ready to Play Juwa777?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                  Put these strategies into action and start playing on Juwa777 today
                </p>
                <CTAButton variant="primary" size="lg" />
              </CardContent>
            </Card>

            {/* FAQ */}
            {post.content.faq && post.content.faq.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {post.content.faq.map((faq, index) => (
                    <Card key={index} className="bg-card border-border/40">
                      <CardHeader>
                        <CardTitle className="text-lg">{faq.question}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Related Posts */}
            <div className="border-t border-border/40 pt-8">
              <h3 className="text-xl font-bold mb-4">Continue Reading</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Link href="/juwa777-review" className="text-primary hover:underline flex items-center gap-2">
                  → Complete Juwa777 Review
                </Link>
                <Link
                  href="/juwa777-download-for-android"
                  className="text-primary hover:underline flex items-center gap-2"
                >
                  → Download for Android
                </Link>
                <Link href="/is-juwa777-legit" className="text-primary hover:underline flex items-center gap-2">
                  → Is Juwa777 Legit?
                </Link>
                <Link href="/blog" className="text-primary hover:underline flex items-center gap-2">
                  → View All Blog Posts
                </Link>
              </div>
            </div>
          </article>
        </section>
      </div>
    </>
  )
}
