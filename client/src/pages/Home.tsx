import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Tv, 
  Film, 
  Zap, 
  Smartphone, 
  Shield, 
  MessageCircle,
  Check,
  X,
  ExternalLink,
  Mail,
  Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import heroBackground from "@assets/generated_images/futuristic_streaming_hero_background.png";

const features = [
  {
    icon: Tv,
    title: "10,000+ Channels",
    description: "Access channels from around the world in HD and 4K quality"
  },
  {
    icon: Film,
    title: "VOD Library",
    description: "Thousands of movies and TV shows on demand"
  },
  {
    icon: Zap,
    title: "99.9% Uptime",
    description: "Reliable streaming with anti-freeze technology"
  },
  {
    icon: Smartphone,
    title: "Multi-Device",
    description: "Watch on any device - TV, phone, tablet, or computer"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Encrypted connections and secure payment processing"
  },
  {
    icon: MessageCircle,
    title: "24/7 Support",
    description: "Dedicated customer support always ready to help"
  }
];

const pricingPlans = {
  trial: {
    name: "Free Trial",
    subtitle: "24-Hour Trial",
    price: "$0",
    period: "day",
    features: [
      "10,000+ Live Channels",
      "VOD Content Library",
      "HD & 4K Quality",
      "1 Connection",
      "24-Hour Access",
      "Full Feature Preview"
    ],
    cta: "Start Free Trial",
    highlight: false
  },
  twoConnections: [
    { duration: "1 Month", price: "$10", period: "mo" },
    { duration: "3 Months", price: "$30", period: "3mo" },
    { duration: "6 Months", price: "$60", period: "6mo" },
    { duration: "1 Year", price: "$90", period: "year", best: true }
  ],
  fourConnections: [
    { duration: "1 Month", price: "$25", period: "mo" },
    { duration: "3 Months", price: "$50", period: "3mo" },
    { duration: "6 Months", price: "$100", period: "6mo" },
    { duration: "1 Year", price: "$180", period: "year", best: true }
  ]
};

const baseFeatures2 = [
  "10,000+ Live Channels",
  "VOD Content Library",
  "HD & 4K Quality",
  "2 Simultaneous Connections",
  "24/7 Support",
  "7-Day Money Back"
];

const baseFeatures4 = [
  "10,000+ Live Channels",
  "VOD Content Library",
  "HD & 4K Quality",
  "4 Simultaneous Connections",
  "24/7 Priority Support",
  "7-Day Money Back"
];

export default function Home() {
  const [termsOpen, setTermsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="noise-overlay" />
      
      <nav className="fixed top-0 left-0 right-0 z-50 bg-glass" data-testid="nav-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-3" data-testid="logo-container">
              <img 
                src="https://streaminfinitytv.com/IMG_0747.png" 
                alt="StreamInfinityTV Logo" 
                className="h-10 sm:h-12 w-auto"
                data-testid="img-logo"
              />
              <span className="font-display text-lg sm:text-xl font-bold text-gradient" data-testid="text-brand">
                StreamInfinityTV
              </span>
            </div>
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

      <section className="relative min-h-screen flex items-center justify-center pt-20 hero-gradient" data-testid="section-hero">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-testid="text-hero-title"
          >
            <span className="text-gradient">Unlimited</span>{" "}
            <span className="text-foreground">Entertainment</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto font-body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            data-testid="text-hero-subtitle"
          >
            Access 10,000+ Channels & VOD Content in Crystal Clear Quality
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold glow-purple transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-secondary/50 text-secondary hover:bg-secondary/20 hover:border-secondary px-8 py-6 text-lg font-semibold transition-all duration-300"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-32 px-4" data-testid="section-features">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4" data-testid="text-features-title">
              Why Choose <span className="text-gradient">StreamInfinityTV?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-glass-card rounded-2xl p-6 sm:p-8 card-shine group hover:border-primary/40 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                data-testid={`card-feature-${index}`}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-body" data-testid={`text-feature-desc-${index}`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 sm:py-32 px-4 pricing-gradient" data-testid="section-pricing">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4" data-testid="text-pricing-title">
              Choose Your <span className="text-gradient">Plan</span>
            </h2>
          </motion.div>

          <motion.div 
            className="bg-glass-card rounded-2xl p-6 sm:p-8 mb-12 max-w-md mx-auto text-center glow-cyan"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-testid="card-trial"
          >
            <div className="text-secondary text-sm font-semibold mb-2 uppercase tracking-wider">
              {pricingPlans.trial.name}
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">
              {pricingPlans.trial.subtitle}
            </h3>
            <div className="mb-6">
              <span className="font-display text-5xl font-bold text-gradient">{pricingPlans.trial.price}</span>
              <span className="text-muted-foreground">/{pricingPlans.trial.period}</span>
            </div>
            <ul className="space-y-3 mb-8 text-left">
              {pricingPlans.trial.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 font-body">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <a href="https://billing.streaminfinitytv.com" target="_blank" rel="noopener noreferrer">
              <Button 
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold py-6 transition-all duration-300 hover:scale-105"
                data-testid="button-trial"
              >
                {pricingPlans.trial.cta}
              </Button>
            </a>
          </motion.div>

          <div className="mb-16">
            <h3 className="font-display text-2xl font-bold text-center mb-8" data-testid="text-2-connections">
              2 Connections
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingPlans.twoConnections.map((plan, index) => (
                <motion.div
                  key={plan.duration}
                  className={`bg-glass-card rounded-2xl p-6 relative card-shine ${plan.best ? 'border-2 border-primary glow-purple' : 'hover:border-primary/40'} transition-all duration-500`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`card-2conn-${index}`}
                >
                  {plan.best && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-1 rounded-full">
                      BEST VALUE
                    </div>
                  )}
                  <h4 className="font-display text-lg font-semibold mb-4 text-center">
                    {plan.duration}
                  </h4>
                  <div className="text-center mb-6">
                    <span className="font-display text-4xl font-bold text-gradient">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {baseFeatures2.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-body">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="https://billing.streaminfinitytv.com" target="_blank" rel="noopener noreferrer">
                    <Button 
                      className={`w-full font-semibold transition-all duration-300 hover:scale-105 ${plan.best ? 'bg-primary hover:bg-primary/90' : 'bg-muted hover:bg-muted/80'}`}
                      data-testid={`button-2conn-${index}`}
                    >
                      Get Started
                    </Button>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-center mb-8" data-testid="text-4-connections">
              4 Connections
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingPlans.fourConnections.map((plan, index) => (
                <motion.div
                  key={plan.duration}
                  className={`bg-glass-card rounded-2xl p-6 relative card-shine ${plan.best ? 'border-2 border-primary glow-gold' : 'hover:border-primary/40'} transition-all duration-500`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`card-4conn-${index}`}
                >
                  {plan.best && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      BEST VALUE
                    </div>
                  )}
                  <h4 className="font-display text-lg font-semibold mb-4 text-center">
                    {plan.duration}
                  </h4>
                  <div className="text-center mb-6">
                    <span className="font-display text-4xl font-bold text-gradient-gold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {baseFeatures4.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-body">
                        <Check className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="https://billing.streaminfinitytv.com" target="_blank" rel="noopener noreferrer">
                    <Button 
                      className={`w-full font-semibold transition-all duration-300 hover:scale-105 ${plan.best ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600' : 'bg-muted hover:bg-muted/80'}`}
                      data-testid={`button-4conn-${index}`}
                    >
                      Get Started
                    </Button>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-border/50" data-testid="footer">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://streaminfinitytv.com/IMG_0747.png" 
                alt="StreamInfinityTV Logo" 
                className="h-8 w-auto"
              />
              <span className="font-display text-lg font-bold text-gradient">
                StreamInfinityTV
              </span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <button 
                onClick={() => setTermsOpen(true)}
                className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm"
                data-testid="button-terms"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => setContactOpen(true)}
                className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm"
                data-testid="button-contact"
              >
                Contact Us
              </button>
              <a 
                href="https://billing.streaminfinitytv.com/index.php?rp=/login"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm flex items-center gap-1"
                data-testid="link-footer-portal"
              >
                Client Portal <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <p className="text-muted-foreground text-sm font-body">
              © 2024 StreamInfinityTV
            </p>
          </div>
        </div>
      </footer>

      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent className="bg-card border-border max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="dialog-terms">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-gradient">Terms of Service</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 text-muted-foreground font-body">
            <div>
              <h4 className="text-foreground font-semibold mb-2">Acceptance of Terms</h4>
              <p className="text-sm">
                By using our IPTV service, you agree to be bound by the following terms and conditions. If you do not agree with any part of these terms, please refrain from using our service.
              </p>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-2">Service Description</h4>
              <p className="text-sm">
                Our IPTV service provides access to live TV channels and video content via the internet. It is essential to understand that the legality of IPTV services varies based on the provider and the content accessed.
              </p>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-2">1. Device Compatibility and Updates</h4>
              <p className="text-sm">
                It's important to consider the potential risks when using proprietary devices. While we can provide recommendations, it's essential to stay informed about updates and their impact.
              </p>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-2">2. Service Maintenance and Availability</h4>
              <p className="text-sm">
                Regular maintenance and updates are essential to keep systems running smoothly. While we'll strive to keep you informed about any disruptions, occasional unforeseen circumstances might affect our ability to provide timely updates.
              </p>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-2">3. Refund Policy</h4>
              <p className="text-sm">
                Refunds are not available once a subscription has been purchased. All sales are final.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="bg-card border-border" data-testid="dialog-contact">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-gradient">Contact Us</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <p className="text-muted-foreground font-body">
              Get in touch with us through any of the following methods:
            </p>
            <div className="space-y-4">
              <a 
                href="mailto:birdman@streaminfinitytv.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                data-testid="link-email"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Email</div>
                  <div className="text-muted-foreground text-sm">birdman@streaminfinitytv.com</div>
                </div>
              </a>
              <a 
                href="https://t.me/+oytUAvLo1VdkNWNh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                data-testid="link-telegram"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Send className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Telegram</div>
                  <div className="text-muted-foreground text-sm">Join our Telegram</div>
                </div>
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
