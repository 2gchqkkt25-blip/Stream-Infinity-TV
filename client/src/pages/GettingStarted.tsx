import { motion } from "framer-motion";
import { 
  Shield, 
  Download, 
  Smartphone, 
  Tv, 
  Gamepad2, 
  Monitor,
  Key,
  Play,
  Mail,
  Send,
  Copy,
  Check,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "wouter";

const installMethods = [
  {
    icon: Smartphone,
    title: "Android / iOS",
    description: "Download IPTV Smarters Pro or TiviMate from your app store"
  },
  {
    icon: Tv,
    title: "Smart TV",
    description: "Install IPTV app from your TV's app store (Android TV, LG, Samsung)"
  },
  {
    icon: Gamepad2,
    title: "Fire Stick",
    description: "Use Downloader code: 9043688"
  },
  {
    icon: Monitor,
    title: "Computer",
    description: "Use VLC Media Player, IPTV Smarters, or any M3U compatible player"
  }
];

const enjoyFeatures = [
  "10,000+ live TV channels from around the world",
  "Thousands of movies and TV shows on demand",
  "HD and 4K quality streams",
  "Sports, news, entertainment, and more",
  "24/7 access to all content"
];

const quickReference = [
  { label: "Downloader Code:", value: "9043688", highlight: true },
  { label: "Find your login credentials in your client dashboard under \"Services\"" },
  { label: "Need the Downloader app? Search for it in your device's app store" },
  { label: "Having issues? Contact our support team for assistance" }
];

export default function GettingStarted() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText("9043688");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="noise-overlay" />
      
      <nav className="fixed top-0 left-0 right-0 z-50 bg-glass" data-testid="nav-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-2 sm:gap-3" data-testid="logo-container">
              <img 
                src="https://streaminfinitytv.com/IMG_0747.png" 
                alt="StreamInfinityTV Logo" 
                className="h-10 sm:h-12 w-auto"
                data-testid="img-logo"
              />
              <span className="font-display text-lg sm:text-xl font-bold text-gradient" data-testid="text-brand">
                StreamInfinityTV
              </span>
            </Link>
            <a 
              href="https://billing.streaminfinitytv.com/index.php?rp=/login"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-client-portal"
            >
              <Button 
                variant="outline" 
                className="border-primary/50 hover:bg-primary/20 hover:border-primary transition-all duration-300 text-xs sm:text-sm"
              >
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Client Portal
              </Button>
            </a>
          </div>
        </div>
      </nav>

      <section className="pt-28 sm:pt-36 pb-12 px-4 hero-gradient" data-testid="section-hero">
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <motion.h1 
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-testid="text-page-title"
          >
            <span className="text-gradient">Getting</span>{" "}
            <span className="text-foreground">Started</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl text-muted-foreground font-body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            data-testid="text-page-subtitle"
          >
            Follow these simple steps to start streaming in minutes
          </motion.p>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4" data-testid="section-steps">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <motion.div
            className="bg-glass-card rounded-2xl p-6 sm:p-8 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-testid="step-1"
          >
            <div className="absolute -left-3 sm:-left-4 top-6 sm:top-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display text-xl font-bold glow-purple">
              1
            </div>
            <div className="ml-8 sm:ml-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3">
                <Key className="w-6 h-6 text-primary" />
                Before You Begin
              </h3>
              <p className="text-muted-foreground font-body mb-4">
                Make sure you have your login credentials ready. You can find them in your StreamInfinityTV client dashboard under <strong className="text-foreground">Services</strong>.
              </p>
              <div className="bg-muted/30 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-2 font-semibold">Your credentials include:</p>
                <ul className="space-y-1 text-sm text-muted-foreground font-body">
                  <li>• Username</li>
                  <li>• Password</li>
                  <li>• Server URL</li>
                  <li>• M3U playlist URL (optional)</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-glass-card rounded-2xl p-6 sm:p-8 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            data-testid="step-2"
          >
            <div className="absolute -left-3 sm:-left-4 top-6 sm:top-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display text-xl font-bold glow-purple">
              2
            </div>
            <div className="ml-8 sm:ml-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3">
                <Download className="w-6 h-6 text-primary" />
                Install StreamInfinityTV App
              </h3>
              
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 mb-6 border border-primary/20">
                <p className="text-foreground font-semibold mb-4">Easy Installation with Downloader App:</p>
                <ol className="space-y-2 text-muted-foreground font-body mb-6">
                  <li>1. Download the <strong className="text-foreground">Downloader</strong> app from your device's app store</li>
                  <li>2. Open Downloader and enter this code:</li>
                </ol>
                <div className="flex items-center justify-center gap-4">
                  <div className="bg-background/80 rounded-xl px-8 py-4 border border-primary/40">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-gradient" data-testid="text-downloader-code">9043688</span>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/20"
                    onClick={copyCode}
                    data-testid="button-copy-code"
                  >
                    {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                  </Button>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  The StreamInfinityTV app will automatically download and install
                </p>
              </div>

              <p className="text-muted-foreground font-semibold mb-4">Alternative Methods:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {installMethods.map((method, index) => (
                  <div 
                    key={method.title}
                    className="bg-muted/30 rounded-xl p-4 hover:bg-muted/50 transition-colors"
                    data-testid={`card-install-${index}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <method.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{method.title}</h4>
                        <p className="text-sm text-muted-foreground">{method.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-glass-card rounded-2xl p-6 sm:p-8 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            data-testid="step-3"
          >
            <div className="absolute -left-3 sm:-left-4 top-6 sm:top-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display text-xl font-bold glow-purple">
              3
            </div>
            <div className="ml-8 sm:ml-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary" />
                Enter Your Credentials
              </h3>
              <p className="text-muted-foreground font-body mb-4">
                Open your IPTV app and enter the login information from your welcome email:
              </p>
              <div className="bg-muted/30 rounded-xl p-4 space-y-2">
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Username:</strong> Provided in your email
                </p>
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Password:</strong> Provided in your email
                </p>
                <p className="text-muted-foreground font-body">
                  <strong className="text-foreground">Server URL:</strong> Provided in your email
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Or use the M3U URL if your player supports it.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-glass-card rounded-2xl p-6 sm:p-8 relative glow-cyan"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            data-testid="step-4"
          >
            <div className="absolute -left-3 sm:-left-4 top-6 sm:top-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center font-display text-xl font-bold glow-cyan">
              4
            </div>
            <div className="ml-8 sm:ml-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3">
                <Play className="w-6 h-6 text-secondary" />
                Start Watching!
              </h3>
              <p className="text-muted-foreground font-body mb-4">
                That's it! You're now ready to enjoy:
              </p>
              <ul className="space-y-2">
                {enjoyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground font-body">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 pricing-gradient" data-testid="section-reference">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-glass-card rounded-2xl p-6 sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-testid="card-quick-reference"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-6 text-center">
              📋 Quick Reference
            </h3>
            <ul className="space-y-3">
              {quickReference.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground font-body">
                  <span className="text-primary">•</span>
                  {item.value ? (
                    <span>
                      <strong className="text-foreground">{item.label}</strong>{" "}
                      <span className={item.highlight ? "font-display text-gradient font-bold" : ""}>
                        {item.value}
                      </span>
                    </span>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4" data-testid="section-help">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4" data-testid="text-help-title">
              Need <span className="text-gradient">Help?</span>
            </h3>
            <p className="text-muted-foreground font-body mb-8">
              Our support team is here to help you get started. If you have any questions or need assistance with setup, don't hesitate to reach out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:birdman@streaminfinitytv.com">
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold glow-purple transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  data-testid="button-email-support"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Email Support
                </Button>
              </a>
              <a href="https://t.me/+oytUAvLo1VdkNWNh" target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline"
                  className="border-secondary/50 text-secondary hover:bg-secondary/20 hover:border-secondary px-8 py-6 text-lg font-semibold transition-all duration-300 w-full sm:w-auto"
                  data-testid="button-telegram"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Join Telegram
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-border/50" data-testid="footer">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-3">
              <img 
                src="https://streaminfinitytv.com/IMG_0747.png" 
                alt="StreamInfinityTV Logo" 
                className="h-8 w-auto"
              />
              <span className="font-display text-lg font-bold text-gradient">
                StreamInfinityTV
              </span>
            </Link>
            
            <p className="text-muted-foreground text-sm font-body">
              © 2024 StreamInfinityTV
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
