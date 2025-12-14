import { CTAButton } from "@/components/cta-button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Zap, Shield, DollarSign, Smartphone, Clock } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { SchemaMarkup } from "@/components/schema-markup"

export const metadata: Metadata = {
  title: "Juwa777 Casino - Play Real Money Games Online | Official Guide",
  description:
    "Play Juwa777 Casino games for real money. Download the official Juwa777 app for Android & iOS. Get fast payouts, exciting slots, and fish games. Start winning today!",
  keywords:
    "juwa777, juwa 777, juwa777 casino, juwa777 download, juwa777 app, online casino, real money casino, juwa777 games",
  openGraph: {
    title: "Juwa777 Casino - Play Real Money Games Online",
    description: "Download Juwa777 for Android & iOS. Play real money slots, fish games with fast payouts.",
    type: "website",
  },
}

export default function HomePage() {
  return (
    <>
      <SchemaMarkup type="organization" />
      <SchemaMarkup type="website" />

      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container relative py-24 md:py-32">
            <div className="mx-auto max-w-4xl text-center space-y-8">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                #1 Rated Online Casino Platform
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Experience the Thrill of{" "}
                <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--emerald)] bg-clip-text text-transparent">
                  Juwa777 Casino
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
                Play real money slots, fish games, and table games on the most trusted online casino platform. Download
                Juwa777 for Android and iOS today and start winning big with fast, secure payouts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <CTAButton variant="primary" size="lg" />
                <CTAButton variant="secondary" size="lg" />
              </div>
              <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span>Real Money Games</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span>Fast Withdrawals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span>Secure Platform</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="container py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Juwa777 Casino?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Join thousands of players who trust Juwa777 for the ultimate online casino experience
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real Money Winnings</CardTitle>
                <CardDescription>
                  Play with real money and win big on hundreds of slot machines, fish games, and table games
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Lightning Fast Payouts</CardTitle>
                <CardDescription>
                  Get your winnings quickly with our streamlined withdrawal process. Most payouts processed within 24
                  hours
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Secure & Safe</CardTitle>
                <CardDescription>
                  Your safety is our priority. Bank-grade encryption protects all your transactions and personal
                  information
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Mobile Gaming</CardTitle>
                <CardDescription>
                  Download the Juwa777 app for Android and iOS. Play anywhere, anytime on your mobile device
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Instant Play</CardTitle>
                <CardDescription>
                  No waiting around. Create your account and start playing your favorite casino games in minutes
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border/40 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>24/7 Support</CardTitle>
                <CardDescription>
                  Our customer support team is available around the clock to help with any questions or issues
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-y border-border/40 bg-gradient-to-b from-primary/5 to-transparent">
          <div className="container py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Start Playing Juwa777?</h2>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Download the Juwa777 app now and get access to hundreds of exciting casino games. Available for both
                Android and iOS devices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton variant="primary" size="lg" />
                <CTAButton variant="secondary" size="lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="container py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Juwa777 Guides</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about playing on Juwa777 Casino
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="h-full bg-card border-border/40 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <Link href="/juwa777-review" className="group">
                  <CardTitle className="text-primary group-hover:underline">Complete Juwa777 Casino Review</CardTitle>
                </Link>
                <CardDescription className="leading-relaxed">
                  In-depth review of Juwa777 including games, bonuses, payment methods, and our honest verdict on this
                  popular casino platform.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="h-full bg-card border-border/40 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <Link href="/juwa777-download-for-android" className="group">
                  <CardTitle className="text-secondary group-hover:underline">Download Juwa777 for Android</CardTitle>
                </Link>
                <CardDescription className="leading-relaxed">
                  Step-by-step guide to download and install the Juwa777 APK on your Android device. Safe installation
                  instructions included.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="h-full bg-card border-border/40 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <Link href="/is-juwa777-legit" className="group">
                  <CardTitle className="text-primary group-hover:underline">Is Juwa777 Legit?</CardTitle>
                </Link>
                <CardDescription className="leading-relaxed">
                  Find out if Juwa777 is safe and legitimate. We investigate security, licensing, payout reliability,
                  and player reviews.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* About Juwa777 */}
        <section className="border-t border-border/40 bg-card">
          <div className="container py-16 md:py-24">
            <div className="mx-auto max-w-3xl space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">About Juwa777 Casino</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Juwa777</strong> (also known as Juwa 777) is one of the leading
                online casino platforms offering real money gaming experiences. With a vast selection of slot machines,
                fish games, and table games, Juwa777 has become the go-to destination for players seeking entertainment
                and the chance to win big.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The <strong className="text-foreground">Juwa777 casino</strong> platform is available on multiple
                devices through their dedicated mobile apps for Android and iOS. Players can easily download the Juwa777
                APK for Android or install the iOS version to enjoy gaming on the go. The platform offers secure payment
                methods, fast withdrawals, and 24/7 customer support.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Whether you're interested in the{" "}
                <strong className="text-foreground">Juwa777 download for Android</strong>, looking for information about{" "}
                <strong className="text-foreground">Juwa777 withdrawal</strong> options, or wondering "is Juwa777
                legit?", this website provides comprehensive guides and reviews to help you make informed decisions
                about playing on the platform.
              </p>
              <div className="pt-8 text-center">
                <CTAButton variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
