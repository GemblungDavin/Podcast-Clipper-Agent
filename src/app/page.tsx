import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Video,
  Wand2,
  Share2,
  Check,
  ArrowRight,
  Play,
  Sparkles,
  Clock,
  TrendingUp,
  Globe,
  Music,
  Layout,
} from "lucide-react";
import { WaitlistForm } from "@/components/landing/waitlist-form";
import { PricingSection } from "@/components/landing/pricing-section";
import { HeroAnimation } from "@/components/landing/hero-animation";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-body overflow-x-hidden">
      {/* Background Mesh */}
      <div className="fixed inset-0 z-0 mesh-bg opacity-40 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 transition-transform group-hover:scale-110 group-hover:rotate-3">
              <Play className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-heading text-2xl tracking-wide">ClipCast</span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button variant="default" className="rounded-full px-6 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-40 pb-20 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/10 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-white/80">AI-Powered Virality Engine</span>
              </div>
              
              <h1 className="font-heading text-7xl md:text-9xl leading-[0.85] tracking-tighter uppercase mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                Turn Content <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary bg-[length:200%_auto] animate-shimmer">
                  Into Virality
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                Stop editing manually. Our AI identifies 8-12 viral moments from your podcasts and instantly generates vertical clips for TikTok, Shorts, and Reels.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                <Link href="/signup">
                  <Button size="xl" className="w-full sm:w-auto rounded-full text-lg px-8 h-14 bg-white text-black hover:bg-white/90 hover:scale-[1.02] transition-all font-bold">
                    Start Creating Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="xl" className="w-full sm:w-auto rounded-full text-lg px-8 h-14 border-white/10 hover:bg-white/5 backdrop-blur-sm">
                  <Play className="mr-2 w-5 h-5" />
                  See Demo
                </Button>
              </div>

              <div className="mt-12 flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-sm font-mono text-muted-foreground">TRUSTED BY 1,000+ CREATORS</div>
                {/* Add trusted by logos here if available */}
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block perspective-1000">
              <div className="relative z-10 transform-3d rotate-y-12 rotate-x-6 hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700 ease-out">
                <div className="glass-panel p-2 rounded-2xl shadow-2xl shadow-primary/20">
                  {/* Mock UI Container */}
                  <div className="bg-background rounded-xl overflow-hidden border border-white/5 aspect-[4/3] relative">
                     <HeroAnimation />
                     
                     {/* Floating Elements */}
                     <div className="absolute -right-8 -top-8 bg-black/90 p-4 rounded-xl border border-white/10 shadow-xl animate-float">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                              <TrendingUp className="w-5 h-5 text-green-500" />
                           </div>
                           <div>
                              <div className="text-xs text-muted-foreground font-mono">VIRALITY SCORE</div>
                              <div className="text-xl font-bold font-heading">98.5%</div>
                           </div>
                        </div>
                     </div>

                     <div className="absolute -left-8 -bottom-8 bg-black/90 p-4 rounded-xl border border-white/10 shadow-xl animate-float" style={{ animationDelay: "2s" }}>
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                              <Video className="w-5 h-5 text-primary" />
                           </div>
                           <div>
                              <div className="text-xs text-muted-foreground font-mono">CLIPS GENERATED</div>
                              <div className="text-xl font-bold font-heading">12 Ready</div>
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="relative z-10 py-32 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-5xl md:text-6xl mb-6">Engineered for <span className="text-primary">Growth</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A complete suite of tools designed to maximize your content's reach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
            {/* Large Card */}
            <div className="md:col-span-2 glass-card p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-700" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <Wand2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-3xl mb-3">AI Moment Detection</h3>
                <p className="text-muted-foreground text-lg max-w-md">
                  Our advanced algorithms analyze audio levels, laughter, sentiment, and viral keywords to pinpoint the exact moments that will perform best on social media.
                </p>
              </div>
            </div>

            {/* Tall Card */}
            <div className="md:row-span-2 glass-card p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
              <div className="relative z-20 h-full flex flex-col justify-end">
                <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                  <Share2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-3xl mb-3">Multi-Platform Sync</h3>
                <p className="text-muted-foreground">
                  Publish simultaneously to TikTok, YouTube Shorts, and Instagram Reels with a single click.
                </p>
              </div>
            </div>

            {/* Standard Card */}
            <div className="glass-card p-8 rounded-3xl group hover:border-primary/30 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 mb-6">
                <Layout className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl mb-2">Auto-Framing</h3>
              <p className="text-muted-foreground">
                Intelligent face detection keeps speakers centered in 9:16 vertical format.
              </p>
            </div>

             {/* Standard Card */}
             <div className="glass-card p-8 rounded-3xl group hover:border-purple-500/30 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-500 mb-6">
                <Music className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl mb-2">Smart Audio</h3>
              <p className="text-muted-foreground">
                Crystal clear audio processing with visual waveform animations.
              </p>
            </div>

            {/* Wide Card */}
            <div className="md:col-span-2 glass-card p-8 rounded-3xl relative overflow-hidden group">
               <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 bg-secondary/10 rounded-full blur-[50px]" />
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1">
                    <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-500 mb-6">
                      <Globe className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-3xl mb-3">Global Reach</h3>
                    <p className="text-muted-foreground text-lg">
                      Auto-translate captions into 30+ languages to expand your audience worldwide without extra effort.
                    </p>
                  </div>
                  <div className="flex-1 bg-black/40 rounded-xl p-4 border border-white/5 w-full">
                     <div className="space-y-3">
                        <div className="h-2 w-3/4 bg-white/10 rounded-full animate-pulse" />
                        <div className="h-2 w-1/2 bg-white/10 rounded-full animate-pulse delay-75" />
                        <div className="h-2 w-full bg-white/10 rounded-full animate-pulse delay-150" />
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section id="how-it-works" className="relative z-10 py-32 px-6 bg-black/20">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-20">
            <h2 className="font-heading text-5xl md:text-6xl mb-6">Zero Friction Workflow</h2>
          </div>
          
          <div className="space-y-24">
             {/* Step 1 */}
             <div className="flex flex-col md:flex-row items-center gap-12 group">
                <div className="flex-1 text-right md:order-1 order-2">
                   <div className="text-8xl font-heading text-white/5 absolute -z-10 -translate-y-10 -translate-x-10 select-none">01</div>
                   <h3 className="text-3xl font-bold mb-4 font-heading">Input Source</h3>
                   <p className="text-muted-foreground text-lg">Simply paste a YouTube URL or drag & drop your podcast file. We support 4K video and high-fidelity audio formats.</p>
                </div>
                <div className="flex-1 md:order-2 order-1 relative">
                   <div className="glass-card p-1 rounded-2xl aspect-video flex items-center justify-center border-primary/20 group-hover:border-primary/50 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                         <Video className="w-8 h-8 text-primary" />
                      </div>
                   </div>
                </div>
             </div>

             {/* Step 2 */}
             <div className="flex flex-col md:flex-row items-center gap-12 group">
                <div className="flex-1 relative order-1">
                   <div className="glass-card p-1 rounded-2xl aspect-video flex items-center justify-center border-secondary/20 group-hover:border-secondary/50 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center animate-pulse">
                         <Wand2 className="w-8 h-8 text-secondary" />
                      </div>
                   </div>
                </div>
                <div className="flex-1 order-2">
                   <div className="text-8xl font-heading text-white/5 absolute -z-10 -translate-y-10 translate-x-10 select-none">02</div>
                   <h3 className="text-3xl font-bold mb-4 font-heading">AI Processing</h3>
                   <p className="text-muted-foreground text-lg">Our engine processes the content in real-time, scoring moments based on viral potential and generating captions.</p>
                </div>
             </div>

             {/* Step 3 */}
             <div className="flex flex-col md:flex-row items-center gap-12 group">
                <div className="flex-1 text-right md:order-1 order-2">
                   <div className="text-8xl font-heading text-white/5 absolute -z-10 -translate-y-10 -translate-x-10 select-none">03</div>
                   <h3 className="text-3xl font-bold mb-4 font-heading">Publish & Scale</h3>
                   <p className="text-muted-foreground text-lg">Review your generated clips, make quick edits if needed, and push to all your channels instantly.</p>
                </div>
                <div className="flex-1 md:order-2 order-1 relative">
                   <div className="glass-card p-1 rounded-2xl aspect-video flex items-center justify-center border-green-500/20 group-hover:border-green-500/50 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                         <Share2 className="w-8 h-8 text-green-500" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-32 px-6">
        <PricingSection />
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left" />
        <div className="container mx-auto relative">
          <Card className="max-w-4xl mx-auto glass-card border-primary/20 overflow-hidden">
            <CardContent className="p-12 md:p-20 text-center">
              <h2 className="font-heading text-5xl md:text-7xl mb-6">Ready to go viral?</h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                Join thousands of creators who are saving 10+ hours per week with ClipCast.
              </p>
              <div className="max-w-md mx-auto">
                <WaitlistForm />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6 bg-black/40">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Play className="w-4 h-4 text-primary fill-primary" />
              </div>
              <span className="font-heading text-xl tracking-wide">ClipCast</span>
            </div>
            <div className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="mailto:support@clipcast.app" className="hover:text-primary transition-colors">Support</Link>
            </div>
            <p className="text-sm text-muted-foreground font-mono">
              © {new Date().getFullYear()} ClipCast AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
