import { CTAButton } from "@/components/cta-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Download, Shield, FileCheck } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Juwa777 APK Download - Safe & Official Installation Guide",
  description:
    "Download the official Juwa777 APK file safely. Complete guide to installing Juwa777 casino app with security tips and verification steps.",
  keywords: "juwa777 apk, juwa777 apk download, juwa 777 apk, download juwa777 apk, juwa777 app apk",
  openGraph: {
    title: "Juwa777 APK Download - Official & Safe",
    description: "Safe download guide for Juwa777 APK with installation and security instructions.",
    type: "article",
  },
}

export default function Juwa777APKDownloadPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <FileCheck className="h-3 w-3 mr-1" />
              Official APK
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Juwa777 APK Download</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Download the official Juwa777 APK file for Android devices. This guide covers everything you need to know
              about safely downloading, verifying, and installing the Juwa777 casino APK.
            </p>
            <div className="flex gap-4 mt-8">
              <CTAButton variant="primary" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Security Warning */}
      <section className="container py-8 md:py-12">
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-foreground">Important Security Warning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Only download the Juwa777 APK from official sources. Fake or modified APK files from unauthorized
                  websites may contain malware, steal your personal information, or compromise your device security.
                  Always verify the source before downloading.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Content */}
      <section className="container py-8 md:py-12">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* What is APK */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">What is Juwa777 APK?</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Juwa777 APK</strong> is the Android application package file for the
              Juwa777 casino app. An APK file is the standard format used by Android to distribute and install mobile
              applications. Since Juwa777 is not available on the Google Play Store due to real money gaming
              restrictions, the APK file must be downloaded directly from official sources.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              The <strong className="text-foreground">Juwa 777 APK</strong> contains all the necessary files, code, and
              resources needed to install and run the casino application on your Android device. Once installed, you'll
              have access to all the games, features, and functionality of the full Juwa777 platform.
            </p>
          </div>

          {/* APK Details */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">APK File Information</h2>
            <Card className="bg-card border-border/40">
              <CardContent className="pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">File Name</div>
                    <div className="font-semibold text-foreground">Juwa777.apk</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">File Size</div>
                    <div className="font-semibold text-foreground">~95-100 MB</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Minimum Android Version</div>
                    <div className="font-semibold text-foreground">Android 5.0+</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Latest Version</div>
                    <div className="font-semibold text-foreground">Always Updated</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Safety Tips */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">APK Download Safety Tips</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Use Official Sources Only</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Download the Juwa777 APK exclusively from official channels. Third-party websites may offer
                    compromised versions that could harm your device or steal your data.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Verify File Size</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    The legitimate Juwa777 APK should be approximately 95-100 MB. If the file size is significantly
                    different, it may be a fake or modified version.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Check Permissions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Review the app permissions before installing. The app should only request necessary permissions like
                    internet access and storage. Be suspicious of excessive permission requests.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Keep Updated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Always download the latest version of the APK to ensure you have the newest security patches and
                    features. Old versions may have vulnerabilities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Download Instructions */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">How to Download Juwa777 APK</h2>
            <div className="space-y-6">
              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      1
                    </div>
                    <CardTitle>Access Official Source</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    Click the official download button below to access the legitimate Juwa777 APK:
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
                    <CardTitle>Enable Unknown Sources</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Before the APK can install, enable "Unknown Sources" in your Android security settings. This allows
                    installation of apps from sources other than the Play Store.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/40">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      3
                    </div>
                    <CardTitle>Download & Install</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Once downloaded, open the APK file from your device's downloads folder and follow the installation
                    prompts. The process takes just a few seconds.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Comparison */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">APK vs Play Store Apps</h2>
            <Card className="bg-card border-border/40">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Why Not Google Play Store?</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Google Play Store has strict policies against real money gambling applications. Most casino apps,
                      including Juwa777, must be distributed directly through APK files rather than through official app
                      stores.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Is APK Installation Safe?</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Yes, when done correctly. APK installation is a standard Android feature. The key is ensuring you
                      download from legitimate sources and verify the file before installing. Millions of Android users
                      safely install APK files daily.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <Download className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-4">Download Official Juwa777 APK</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Get the authentic, secure version of Juwa777 casino for Android
              </p>
              <CTAButton variant="primary" size="lg" />
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="border-t border-border/40 pt-8">
            <h3 className="text-xl font-bold mb-4">More Installation Guides</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/juwa777-download-for-android"
                className="text-primary hover:underline flex items-center gap-2"
              >
                → Complete Android Installation Guide
              </Link>
              <Link href="/juwa777-ios-download" className="text-primary hover:underline flex items-center gap-2">
                → iOS/iPhone Download Guide
              </Link>
              <Link href="/is-juwa777-legit" className="text-primary hover:underline flex items-center gap-2">
                → Security & Legitimacy Review
              </Link>
              <Link href="/juwa777-review" className="text-primary hover:underline flex items-center gap-2">
                → Full Juwa777 Casino Review
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
