"use client"

import type React from "react"

import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, MessageSquare, Users } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to an API
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Contact Us</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Have questions about Juwa777? Want to partner with us? We're here to help. Fill out the form below and
              we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-card border-border/40">
            <CardHeader>
              <Mail className="h-8 w-8 text-primary mb-2" />
              <CardTitle>General Inquiries</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Questions about Juwa777, our content, or the website? We're happy to help.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/40">
            <CardHeader>
              <Users className="h-8 w-8 text-secondary mb-2" />
              <CardTitle>Partnership Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Interested in affiliate partnerships or business collaborations? Let's talk.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/40">
            <CardHeader>
              <MessageSquare className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Content Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Have a topic you'd like us to cover? Share your suggestions and feedback.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section className="container py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          <Card className="bg-card border-border/40">
            <CardHeader>
              <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              <p className="text-muted-foreground">Fill out the form below and we'll respond within 24-48 hours</p>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Mail className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for contacting us. We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t border-border/40 bg-card">
        <div className="container py-12 md:py-16">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="text-2xl font-bold">Important Information</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Not Affiliated with Juwa777:</strong> JuwaGame.com is an independent
                affiliate and information website. We are not owned by, operated by, or officially affiliated with
                Juwa777.com or its parent company.
              </p>
              <p>
                <strong className="text-foreground">For Juwa777 Player Support:</strong> If you need help with your
                Juwa777 account, deposits, withdrawals, or technical issues, please contact Juwa777's official customer
                support directly through their app or website. We cannot access player accounts or resolve
                platform-specific issues.
              </p>
              <p>
                <strong className="text-foreground">Affiliate Partnerships:</strong> We work as affiliates and may earn
                commission when users sign up through our referral links. We provide honest, unbiased information to
                help players make informed decisions. For partnership inquiries, please use the contact form above.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-12 md:py-16">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="pt-8 pb-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Play Juwa777?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              Download the app and start your casino gaming journey today
            </p>
            <CTAButton variant="primary" size="lg" />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
