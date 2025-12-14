import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, CreditCard, AlertCircle, DollarSign } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Juwa777 Withdrawal Guide - Payment Methods & Processing Times",
  description:
    "Complete guide to Juwa777 withdrawals. Learn about payment methods, processing times, limits, and how to cash out your winnings fast from Juwa777 casino.",
  keywords:
    "juwa777 withdrawal, juwa777 payout, juwa777 cash out, how to withdraw from juwa777, juwa777 payment methods",
  openGraph: {
    title: "Juwa777 Withdrawal Guide - Fast Payouts",
    description: "Everything you need to know about withdrawing money from Juwa777 casino.",
    type: "article",
  },
}

export default function Juwa777WithdrawalPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
              <DollarSign className="h-3 w-3 mr-1" />
              Withdrawal Guide
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Juwa777 Withdrawal Guide</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Complete guide to withdrawing your winnings from Juwa777 casino. Learn about available payment methods,
              processing times, withdrawal limits, and step-by-step instructions to cash out successfully.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-card border-border/40">
            <CardHeader>
              <Clock className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Processing Time</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground mb-2">1-48 hours</p>
              <p className="text-sm text-muted-foreground">Average withdrawal processing time</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/40">
            <CardHeader>
              <DollarSign className="h-8 w-8 text-secondary mb-2" />
              <CardTitle>Minimum Withdrawal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground mb-2">$50</p>
              <p className="text-sm text-muted-foreground">Typical minimum amount</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/40">
            <CardHeader>
              <CreditCard className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground mb-2">Multiple</p>
              <p className="text-sm text-muted-foreground">Bank transfer, crypto, & more</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-8 md:py-12">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Payment Methods */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Available Withdrawal Methods</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Juwa777 offers several payment methods for withdrawals. The availability of specific methods may vary
              based on your location and account status.
            </p>

            <div className="grid gap-6">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">Bank Transfer / Wire Transfer</CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">Direct transfer to your bank account</p>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Popular</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-muted-foreground">Processing Time</div>
                      <div className="font-semibold text-foreground">1-3 business days</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Fees</div>
                      <div className="font-semibold text-foreground">May apply</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Most reliable method. Requires valid bank account information and identity verification.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">Cryptocurrency</CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">Bitcoin, USDT, and other crypto options</p>
                    </div>
                    <Badge className="bg-secondary/10 text-secondary border-secondary/20">Fast</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-muted-foreground">Processing Time</div>
                      <div className="font-semibold text-foreground">1-24 hours</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Fees</div>
                      <div className="font-semibold text-foreground">Blockchain fees apply</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Fastest withdrawal option. Requires a valid cryptocurrency wallet address.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-xl">E-Wallets</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">Digital wallet services</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-muted-foreground">Processing Time</div>
                      <div className="font-semibold text-foreground">1-2 business days</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Fees</div>
                      <div className="font-semibold text-foreground">Varies</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Convenient option. Availability depends on your region and the platform's current partnerships.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Withdrawal Steps */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">How to Withdraw from Juwa777</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Follow these steps to request a withdrawal from your Juwa777 account:
            </p>

            <div className="space-y-6">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      1
                    </div>
                    <CardTitle>Open the Juwa777 App</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Launch the Juwa777 application on your device and log into your account using your credentials.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      2
                    </div>
                    <CardTitle>Navigate to Cashier/Banking</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Find and tap on the Cashier, Banking, or Withdrawal section in the app menu. This is typically
                    located in the account or profile area.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      3
                    </div>
                    <CardTitle>Select Withdrawal Method</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Choose your preferred withdrawal method from the available options. Different methods may have
                    different processing times and fees.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      4
                    </div>
                    <CardTitle>Enter Withdrawal Amount</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Input the amount you wish to withdraw. Make sure it meets the minimum withdrawal requirement and
                    doesn't exceed your available balance.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      5
                    </div>
                    <CardTitle>Provide Payment Details</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Enter your payment information (bank account details, crypto wallet address, etc.). Double-check all
                    information for accuracy to avoid delays.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      6
                    </div>
                    <CardTitle>Submit Withdrawal Request</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Review all details and confirm your withdrawal request. You should receive a confirmation message
                    and a reference number for tracking.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      7
                    </div>
                    <CardTitle>Wait for Processing</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Your withdrawal will be reviewed and processed. Check the transaction status in your account
                    history. Processing times vary by payment method.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Withdrawal Requirements</h2>
            <Card className="bg-card border-border/40">
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Account Verification:</strong>
                      <p className="text-muted-foreground leading-relaxed">
                        You must verify your identity before your first withdrawal. This typically requires submitting
                        government-issued ID and proof of address.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Wagering Requirements:</strong>
                      <p className="text-muted-foreground leading-relaxed">
                        If you've claimed bonuses, you must meet the wagering requirements before withdrawing. Check
                        your bonus terms for specific conditions.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Minimum Balance:</strong>
                      <p className="text-muted-foreground leading-relaxed">
                        Your withdrawal amount must meet the minimum requirement (typically $50) and not exceed your
                        available balance.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Playthrough:</strong>
                      <p className="text-muted-foreground leading-relaxed">
                        Some platforms require you to wager your deposit amount at least once before allowing
                        withdrawals to prevent money laundering.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Tips */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Tips for Faster Withdrawals</h2>
            <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/20">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Verify Early:</strong> Complete account verification as soon
                      as you create your account, before requesting your first withdrawal
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Use Crypto:</strong> Cryptocurrency withdrawals are typically
                      processed faster than bank transfers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Double-Check Details:</strong> Ensure all payment information
                      is accurate to avoid processing delays or failed transfers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Withdraw During Business Hours:</strong> Requests made during
                      business days may be processed faster
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Contact Support:</strong> If your withdrawal is delayed beyond
                      the stated timeframe, reach out to customer support
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Troubleshooting */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Common Withdrawal Issues</h2>
            <div className="space-y-4">
              <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <div className="flex gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                    <div>
                      <CardTitle className="text-lg">Withdrawal Rejected</CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">
                        Common reasons include incomplete verification, unmet wagering requirements, or incorrect
                        payment details. Check your email for specific reasons and contact support.
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <div className="flex gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                    <div>
                      <CardTitle className="text-lg">Payment Not Received</CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">
                        If payment hasn't arrived after the stated timeframe, first check your payment method's account.
                        Then contact Juwa777 support with your withdrawal reference number.
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <div className="flex gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                    <div>
                      <CardTitle className="text-lg">Pending for Too Long</CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">
                        If your withdrawal has been pending for longer than the standard processing time, reach out to
                        customer support. Larger withdrawals may require additional verification.
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Playing?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Download Juwa777 and start playing to earn withdrawable winnings
              </p>
              <CTAButton variant="primary" size="lg" />
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="border-t border-border/40 pt-8">
            <h3 className="text-xl font-bold mb-4">Related Guides</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Link href="/is-juwa777-legit" className="text-primary hover:underline flex items-center gap-2">
                → Is Juwa777 Legit & Safe?
              </Link>
              <Link href="/juwa777-review" className="text-primary hover:underline flex items-center gap-2">
                → Complete Juwa777 Review
              </Link>
              <Link
                href="/juwa777-download-for-android"
                className="text-primary hover:underline flex items-center gap-2"
              >
                → Download for Android
              </Link>
              <Link href="/juwa777-ios-download" className="text-primary hover:underline flex items-center gap-2">
                → Download for iOS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
