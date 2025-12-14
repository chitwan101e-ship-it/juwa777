import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold bg-gradient-to-r from-[var(--gold)] to-[var(--emerald)] bg-clip-text text-transparent">
              JUWA777
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted source for Juwa777 casino information, guides, and downloads. We help you discover the best
              online gaming experience.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/juwa777-review" className="text-muted-foreground hover:text-primary transition-colors">
                  Juwa777 Review
                </Link>
              </li>
              <li>
                <Link
                  href="/juwa777-download-for-android"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Android Download
                </Link>
              </li>
              <li>
                <Link
                  href="/juwa777-ios-download"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  iOS Download
                </Link>
              </li>
              <li>
                <Link href="/is-juwa777-legit" className="text-muted-foreground hover:text-primary transition-colors">
                  Is Juwa777 Legit?
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/juwa777-withdrawal" className="text-muted-foreground hover:text-primary transition-colors">
                  Withdrawal Guide
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">About Juwa777</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Juwa777 is a leading online casino platform offering exciting real money games, slots, and fish games with
              secure payments and fast withdrawals.
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} JuwaGame.com - All rights reserved.</p>
            <p className="text-center">
              This is an independent affiliate website. We are not affiliated with Juwa777.com
            </p>
          </div>
          <div className="space-y-3 text-xs text-muted-foreground">
            <p className="font-semibold text-destructive">⚠️ 18+ Only - Responsible Gambling</p>
            <p className="leading-relaxed">
              <strong>Affiliate Disclosure:</strong> JuwaGame.com is an affiliate marketing website. We may earn
              commission when you sign up or make deposits through our referral links to Juwa777.com. This comes at no
              additional cost to you.
            </p>
            <p className="leading-relaxed">
              <strong>Gambling Disclaimer:</strong> Online gambling may not be legal in your jurisdiction. Please check
              your local laws before playing. Gamble responsibly and never bet more than you can afford to lose. If you
              have a gambling problem, seek help at organizations like the National Council on Problem Gambling.
            </p>
            <p className="leading-relaxed">
              <strong>Keywords:</strong> Juwa777, Juwa 777, Juwa777 Casino, Juwa777 Download, Juwa777 APK, Juwa777
              Android, Juwa777 iOS, Juwa777 App, Juwa777 Games, Online Casino, Real Money Casino, Fish Games, Slot
              Games, Casino Bonuses, Fast Withdrawals
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
