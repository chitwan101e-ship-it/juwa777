import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Star, TrendingUp, Gift, Users } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Juwa777 Casino Review 2024 - Honest Expert Analysis",
  description:
    "Complete Juwa777 casino review covering games, bonuses, withdrawals, and safety. Is Juwa777 worth playing? Read our expert analysis before you sign up.",
  keywords: "juwa777 review, juwa777 casino review, juwa 777 review, is juwa777 legit, juwa777 games",
  openGraph: {
    title: "Juwa777 Casino Review 2024 - Expert Analysis",
    description: "Honest review of Juwa777 casino - games, bonuses, withdrawals, and platform security analysis.",
    type: "article",
  },
}

export default function Juwa777ReviewPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Expert Review</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Juwa777 Casino Review 2024</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Our comprehensive review of Juwa777 casino covers everything you need to know before playing - from game
              selection and bonuses to withdrawal speeds and platform security.
            </p>
            <div className="flex gap-4 mt-8">
              <CTAButton variant="primary" size="lg" />
              <Link
                href="/juwa777-download-for-android"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 h-11 px-8"
              >
                Download Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="container py-12 md:py-16">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Overall Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-6 w-6 fill-secondary text-secondary" />
                ))}
              </div>
              <span className="text-2xl font-bold text-foreground">4.5/5</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Game Selection</div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="font-semibold">4.8/5</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Payout Speed</div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="font-semibold">4.5/5</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">User Experience</div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="font-semibold">4.3/5</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Content */}
      <section className="container py-8 md:py-12">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">What is Juwa777?</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Juwa777</strong> (also written as Juwa 777) is a popular online casino
              platform that offers real money gaming through mobile apps for Android and iOS devices. The platform has
              gained significant popularity for its wide selection of slot games, fish games, and table games, combined
              with relatively fast payout processing times.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Unlike traditional online casinos that operate through web browsers, Juwa777 primarily functions through
              downloadable applications, making it convenient for mobile gaming enthusiasts who want to play on the go.
            </p>
          </div>

          {/* Games */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Game Selection</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <TrendingUp className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Slot Games</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Hundreds of slot machines with various themes, from classic 3-reel slots to modern video slots with
                    bonus features and progressive jackpots.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Gift className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle>Fish Games</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Popular fish shooting games where players can win real money by catching different types of fish
                    with varying point values.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Users className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Table Games</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Classic casino table games including variations of poker, blackjack, and other card games for
                    traditional casino enthusiasts.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Star className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle>Live Dealer</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Experience real-time gaming with professional dealers streaming live from casino studios for an
                    authentic casino atmosphere.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* Bonuses */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Bonuses & Promotions</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Juwa777 offers various bonuses and promotions to both new and existing players. New players typically
              receive a welcome bonus upon their first deposit, while regular players can take advantage of reload
              bonuses, cashback offers, and special event promotions.
            </p>
            <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/20">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Welcome Bonus:</strong> New players can receive bonus credits on their first deposit
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Reload Bonuses:</strong> Regular deposit bonuses for existing players
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Cashback Offers:</strong> Get a percentage of losses back as bonus credits
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>VIP Program:</strong> Exclusive rewards and benefits for high-volume players
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Pros & Cons */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Pros & Cons</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card border-primary/20">
                <CardHeader>
                  <CardTitle className="text-primary">Pros</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Wide selection of games and slots</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Mobile-friendly apps for Android and iOS</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Fast withdrawal processing times</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Multiple payment options available</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">24/7 customer support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Regular bonuses and promotions</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-card border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive">Cons</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Limited availability in some regions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Requires downloading separate apps</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Wagering requirements on bonuses</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">No traditional web browser version</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Final Verdict */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Final Verdict</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Juwa777</strong> is a solid choice for mobile casino gaming
              enthusiasts who prefer playing on their smartphones or tablets. The platform excels in game variety,
              particularly with its extensive slot and fish game collections. The mobile apps are well-designed and
              offer smooth gameplay experiences.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              While there are some drawbacks, such as regional restrictions and the requirement to download separate
              applications, the overall user experience is positive. The fast withdrawal processing times and responsive
              customer support are particularly noteworthy advantages.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              If you're looking for a mobile-first casino platform with real money gaming options, Juwa777 is definitely
              worth considering. Just make sure to check if the service is available in your region and always gamble
              responsibly.
            </p>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Try Juwa777?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Download the Juwa777 app now and start playing hundreds of exciting casino games
              </p>
              <CTAButton variant="primary" size="lg" />
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="border-t border-border/40 pt-8">
            <h3 className="text-xl font-bold mb-4">Related Articles</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/juwa777-download-for-android"
                className="text-primary hover:underline flex items-center gap-2"
              >
                → How to Download Juwa777 for Android
              </Link>
              <Link href="/juwa777-ios-download" className="text-primary hover:underline flex items-center gap-2">
                → Juwa777 iOS Download Guide
              </Link>
              <Link href="/is-juwa777-legit" className="text-primary hover:underline flex items-center gap-2">
                → Is Juwa777 Legit and Safe?
              </Link>
              <Link href="/juwa777-withdrawal" className="text-primary hover:underline flex items-center gap-2">
                → Juwa777 Withdrawal Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
