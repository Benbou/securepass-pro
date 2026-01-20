import { Shield, Lock, Chrome, Key, RefreshCw, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LandingPageProps {
  onLogin: () => void
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const features = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption keeps your credentials safe and secure.',
    },
    {
      icon: Lock,
      title: 'Zero Knowledge',
      description: 'Only you can access your passwords. We never see your data.',
    },
    {
      icon: Chrome,
      title: 'Chrome Auto-fill',
      description: 'Seamless browser integration for effortless logins across all sites.',
    },
    {
      icon: Key,
      title: 'Password Generator',
      description: 'Create strong, unique passwords with our built-in generator.',
    },
    {
      icon: RefreshCw,
      title: 'Real-time Sync',
      description: 'Access your passwords from any device, always up to date.',
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Share credentials securely with your team members.',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
              <Shield className="w-5 h-5 text-background" />
            </div>
            <span className="font-semibold text-lg">SecurePass Pro</span>
          </div>
          <Button onClick={onLogin} size="sm">
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground mb-6">
            <Lock className="w-3.5 h-3.5" />
            Enterprise-grade security
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto mb-6">
            Secure Password Management for Your Company
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Store, manage, and share credentials securely across your organization. 
            With Chrome auto-fill, your team never needs to remember passwords again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={onLogin} size="lg" className="gap-2">
              <Shield className="w-4 h-4" />
              Get Started Free
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Chrome className="w-4 h-4" />
              Chrome Extension
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to stay secure
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built for teams who take security seriously. SecurePass Pro gives you 
              complete control over your credentials.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl bg-card border border-border hover:border-border/80 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-foreground/5 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center bg-foreground text-background rounded-2xl p-12">
            <h2 className="text-3xl font-bold mb-4">
              Ready to secure your team?
            </h2>
            <p className="text-background/70 mb-8 text-lg">
              Join thousands of companies who trust SecurePass Pro with their credentials.
            </p>
            <Button
              onClick={onLogin}
              size="lg"
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SecurePass Pro. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
