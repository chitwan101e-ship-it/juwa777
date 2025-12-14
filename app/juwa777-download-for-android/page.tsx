import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Download, Smartphone, Shield } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Download Juwa777 for Android - Complete APK Installation Guide",
  description:
    "Learn how to download and install Juwa777 APK on Android devices. Step-by-step guide with safety tips for installing the Juwa777 casino app on your phone.",
  keywords:
    "juwa777 download, juwa777 android, juwa777 apk download, juwa777 app download, download juwa 777, juwa777 mobile",
  openGraph: {
    title: "Download Juwa777 for Android - Installation Guide",
    description: "Complete guide to download and install Juwa777 APK safely on Android devices.",
    type: "article",
  },
}

export default function Juwa777AndroidDownloadPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Smartphone className="h-3 w-3 mr-1" />
              Android Guide
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Download Juwa777 for Android
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Complete guide to downloading and installing the Juwa777 APK on your Android device. Follow our safe,
              step-by-step instructions to start playing in minutes.
            </p>
            <div className="flex gap-4 mt-8">
              <CTAButton variant="primary" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="container py-8 md:py-12">
        <Card className="border-secondary/50 bg-secondary/5">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <Shield className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-foreground">Download Safety Notice</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Always download Juwa777 APK from official sources only. Never download from third-party websites to
                  avoid malware or compromised versions. The official download link will redirect you to the legitimate
                  Juwa777 source.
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
            <h2 className="text-3xl font-bold">System Requirements</h2>
            <Card className="bg-card border-border/40">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Operating System:</strong> Android 5.0 (Lollipop) or higher
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Storage Space:</strong> At least 100 MB of free space
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>Internet Connection:</strong> Stable WiFi or mobile data connection
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">
                      <strong>RAM:</strong> Minimum 2 GB RAM recommended for smooth gameplay
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Installation Steps */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Step-by-Step Installation Guide</h2>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    1
                  </div>
                  <CardTitle>Enable Unknown Sources</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  Before downloading the APK, you need to allow installations from unknown sources:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Open your Android device's Settings</li>
                  <li className="leading-relaxed">• Go to Security or Privacy settings</li>
                  <li className="leading-relaxed">• Find "Unknown Sources" or "Install Unknown Apps"</li>
                  <li className="leading-relaxed">• Enable the option for your browser or file manager</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    2
                  </div>
                  <CardTitle>Download Juwa777 APK</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  Click the download button below to get the official Juwa777 APK file:
                </p>
                <div className="flex justify-start pt-2">
                  <CTAButton variant="primary" size="lg" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The download will begin automatically. Wait for the APK file to complete downloading to your device.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    3
                  </div>
                  <CardTitle>Install the APK File</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">After downloading, install the application:</p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Open your device's Downloads folder</li>
                  <li className="leading-relaxed">• Tap on the Juwa777 APK file</li>
                  <li className="leading-relaxed">• Click "Install" when prompted</li>
                  <li className="leading-relaxed">• Wait for the installation to complete</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/40">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    4
                  </div>
                  <CardTitle>Launch Juwa777</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">Once installed, you're ready to start playing:</p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="leading-relaxed">• Open the Juwa777 app from your home screen or app drawer</li>
                  <li className="leading-relaxed">• Create your account or log in</li>
                  <li className="leading-relaxed">• Make your first deposit</li>
                  <li className="leading-relaxed">• Start playing and winning!</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Troubleshooting */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Troubleshooting Common Issues</h2>
            <Card className="bg-card border-border/40">
              <CardHeader>
                <CardTitle className="text-xl">Installation Problems?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">"App Not Installed" Error</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Make sure you've enabled "Unknown Sources" in your security settings. Also, check if you have enough
                    storage space available.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Download Failed</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Check your internet connection and try downloading again. Make sure you're using the official
                    download link.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">App Crashes on Launch</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Clear the app's cache and data, or uninstall and reinstall the application. Ensure your Android
                    version meets the minimum requirements.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Is it safe to download Juwa777 APK?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes, when downloaded from the official source. Always use the official download link and never
                    download from third-party sites to ensure you're getting the authentic, secure version.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Why isn't Juwa777 available on Google Play Store?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Google Play Store has restrictions on real money gaming apps. Juwa777 is distributed directly
                    through APK download to provide users with access to their platform.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <CardTitle className="text-lg">Do I need to update the app manually?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    The app will typically notify you when updates are available. You'll need to download and install
                    updates manually since it's not from the Play Store.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <Download className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-4">Ready to Download Juwa777?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Get started with Juwa777 casino on your Android device today
              </p>
              <CTAButton variant="primary" size="lg" />
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="border-t border-border/40 pt-8">
            <h3 className="text-xl font-bold mb-4">Related Guides</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Link href="/juwa777-apk-download" className="text-primary hover:underline flex items-center gap-2">
                → Juwa777 APK Download Guide
              </Link>
              <Link href="/juwa777-ios-download" className="text-primary hover:underline flex items-center gap-2">
                → Download for iOS/iPhone
              </Link>
              <Link href="/juwa777-review" className="text-primary hover:underline flex items-center gap-2">
                → Full Juwa777 Review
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
