import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Download, Smartphone, AlertCircle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Download Juwa777 for iOS - iPhone & iPad Installation Guide",
  description:
    "Complete guide to download Juwa777 on iOS devices. Learn how to install the Juwa777 casino app on iPhone and iPad with step-by-step instructions.",
  keywords: "juwa777 ios, juwa777 iphone, juwa777 ios download, download juwa777 iphone, juwa777 ipad, juwa 777 ios",
  openGraph: {
    title: "Juwa777 iOS Download - iPhone & iPad Guide",
    description: "How to download and install Juwa777 casino on iOS devices including iPhone and iPad.",
    type: "article",
  },
}

export default function Juwa777IOSDownloadPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Smartphone className="h-3 w-3 mr-1" />
              iOS Guide
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Download Juwa777 for iOS</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Complete installation guide for Juwa777 casino on iPhone and iPad. Follow these steps to download and
              install the app on your iOS device.
            </p>
            <div className="flex gap-4 mt-8">
              <CTAButton variant="primary" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* iOS Notice */}
      <section className="container py-8 md:py-12">
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-foreground">iOS Installation Method</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Due to Apple's App Store policies, Juwa777 is not available as a direct download from the App Store.
                  The installation process for iOS differs from Android and requires following specific steps outlined
                  below. This is a standard process for casino apps on iOS devices.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Content */}
      <section className="container py-8 md:py-12">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Requirements */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">iOS System Requirements</h2>
            <Card className="bg-card border-border/40">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>iOS Version:</strong> iOS 11.0 or later (iPhone 5s and newer)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Compatible Devices:</strong> iPhone, iPad, and iPod Touch
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Storage Space:</strong> At least 150 MB of free space
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Internet Connection:</strong> Stable WiFi or cellular data connection
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Installation Steps */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">How to Install Juwa777 on iPhone/iPad</h2>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    1
                  </div>
                  <CardTitle>Access Official Download Link</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  Click the download button below using Safari browser on your iOS device. It's important to use Safari
                  as other browsers may not support the installation process:
                </p>
                <CTAButton variant="primary" size="lg" />
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    2
                  </div>
                  <CardTitle>Download the App Profile</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  After clicking the download link, you'll be prompted to download a configuration profile:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Tap "Allow" when prompted to download the profile</li>
                  <li className="leading-relaxed">• Wait for the download to complete</li>
                  <li className="leading-relaxed">• You'll see a notification that the profile has been downloaded</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    3
                  </div>
                  <CardTitle>Install the Profile</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">Install the downloaded profile:</p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Open your device Settings</li>
                  <li className="leading-relaxed">• Tap "Profile Downloaded" (appears at the top)</li>
                  <li className="leading-relaxed">• Tap "Install" in the top right corner</li>
                  <li className="leading-relaxed">• Enter your device passcode if prompted</li>
                  <li className="leading-relaxed">• Tap "Install" again to confirm</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    4
                  </div>
                  <CardTitle>Trust the App Developer</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  Before launching the app, you need to trust the developer certificate:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Go to Settings → General → VPN & Device Management</li>
                  <li className="leading-relaxed">• Tap on the Juwa777 developer profile</li>
                  <li className="leading-relaxed">• Tap "Trust [Developer Name]"</li>
                  <li className="leading-relaxed">• Confirm by tapping "Trust" in the popup</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    5
                  </div>
                  <CardTitle>Launch Juwa777</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">You're all set! Now you can start playing:</p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Find the Juwa777 icon on your home screen</li>
                  <li className="leading-relaxed">• Tap to open the app</li>
                  <li className="leading-relaxed">• Create your account or log in</li>
                  <li className="leading-relaxed">• Make a deposit and start playing!</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Troubleshooting */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">iOS Installation Troubleshooting</h2>
            <Card className="bg-card border-border/40">
              <CardHeader>
                <CardTitle className="text-xl">Common iOS Installation Issues</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">"Untrusted Enterprise Developer"</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    This means you haven't trusted the developer certificate yet. Go to Settings → General → VPN &
                    Device Management and trust the Juwa777 developer profile.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">"Unable to Download App"</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Make sure you're using Safari browser and have a stable internet connection. Try clearing Safari's
                    cache and attempting the download again.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">App Won't Open</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Delete the app and reinstall following all steps carefully. Make sure your iOS version meets the
                    minimum requirements (iOS 11.0 or later).
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Certificate Revoked</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    If you see this message, the developer certificate has expired. You'll need to download and install
                    the latest version with an updated certificate.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">iOS Download FAQ</h2>
            <div className="space-y-4">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Why isn't Juwa777 on the App Store?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Apple's App Store has strict policies against real money gambling applications in most regions.
                    Juwa777 must be distributed through direct download methods instead of the App Store.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Is it safe to install apps this way on iOS?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes, when downloaded from official sources. The enterprise distribution method is legitimate and
                    used by many apps. iOS has built-in security features that protect you even with apps installed
                    outside the App Store.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Will the app work on iPad?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes, Juwa777 is compatible with iPad devices running iOS 11.0 or later. The same installation
                    process applies to both iPhone and iPad.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <Download className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-4">Download Juwa777 for iOS</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Get started with Juwa777 casino on your iPhone or iPad today
              </p>
              <CTAButton variant="primary" size="lg" />
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="border-t border-border/40 pt-8">
            <h3 className="text-xl font-bold mb-4">More Download Guides</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/juwa777-download-for-android"
                className="text-primary hover:underline flex items-center gap-2"
              >
                → Android Download Guide
              </Link>
              <Link href="/juwa777-apk-download" className="text-primary hover:underline flex items-center gap-2">
                → APK Download for Android
              </Link>
              <Link href="/juwa777-review" className="text-primary hover:underline flex items-center gap-2">
                → Full Juwa777 Casino Review
              </Link>
              <Link href="/is-juwa777-legit" className="text-primary hover:underline flex items-center gap-2">
                → Is Juwa777 Safe & Legit?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
