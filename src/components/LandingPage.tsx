import { Link } from '@tanstack/react-router';
import { Shield, BookOpen, Award, Zap, CheckCircle, ArrowRight } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold">G</span>
          </div>
          <span className="font-heading font-semibold text-lg">Granite Safety</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-text-light">
          <a href="#courses" className="hover:text-text transition-colors">Courses</a>
          <a href="#features" className="hover:text-text transition-colors">Features</a>
          <a href="#pricing" className="hover:text-text transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-text-light hover:text-text transition-colors hidden sm:block">Sign In</button>
          <Link
            to="/course"
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
          >
            Start Training
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(239,159,39,0.4) 0%, transparent 40%), radial-gradient(circle at 80% 80%, rgba(239,159,39,0.15) 0%, transparent 40%)'
          }} />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium tracking-wider uppercase mb-6">
              OSHA Compliant Safety Training
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Safety training that actually <span className="text-primary">works.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl leading-relaxed">
              Modern, immersive safety courses with AI-generated scenario videos, interactive assessments, and verifiable certificates. Built to make your old training provider look like a 2004 PowerPoint.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/course"
                className="px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-medium text-lg transition-colors flex items-center gap-2"
              >
                Try the Demo <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-3.5 rounded-xl border border-white/20 text-white hover:bg-white/5 font-medium transition-colors">
                See Pricing
              </button>
            </div>

            <div className="flex flex-wrap gap-6 mt-12 text-white/60 text-sm">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" /> OSHA 1926 Compliant</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" /> Certificate Included</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" /> Works on Mobile</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" /> AI-Powered Videos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison strip */}
      <section className="bg-white border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-heading font-bold">Why teams switch from Click Safety</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="text-4xl font-mono font-bold text-primary mb-2">9</div>
              <div className="font-medium">AI Scenario Videos</div>
              <div className="text-sm text-text-light mt-1">vs. zero in Click Safety</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-mono font-bold text-primary mb-2">52</div>
              <div className="font-medium">Interactive Questions</div>
              <div className="text-sm text-text-light mt-1">with full explanatory feedback</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-mono font-bold text-primary mb-2">100%</div>
              <div className="font-medium">Mobile Responsive</div>
              <div className="text-sm text-text-light mt-1">not an iframe slideshow</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold mb-3">Built for how people actually learn</h2>
          <p className="text-text-light max-w-xl mx-auto">Not a slide deck with an orange border. A real learning experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'AI-Generated Videos', desc: 'Realistic scenario-based videos replace stock photos. Workers see themselves in the situations.' },
            { icon: BookOpen, title: 'Explanatory Feedback', desc: 'When you get a question wrong, we explain why — not just "Incorrect."' },
            { icon: Shield, title: 'OSHA Compliant', desc: 'Covers 29 CFR 1926 Subpart K. Meets employer obligations for electrical safety training.' },
            { icon: Award, title: 'Verifiable Certificates', desc: 'Print-worthy certificates with unique IDs. Not a generic PDF.' },
            { icon: CheckCircle, title: 'Progress Tracking', desc: 'Section-by-section completion indicators. Know exactly where you are.' },
            { icon: ArrowRight, title: 'Modern Interface', desc: 'Full-width layouts, animated stat callouts, interactive tables. No 2004 PowerPoint vibes.' },
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-xl border border-border bg-white hover:shadow-lg transition-shadow">
              <f.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-heading font-medium text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-text-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course card */}
      <section id="courses" className="bg-bg-sidebar border-y border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold">Available Courses</h2>
          </div>
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-center justify-center">
                <Zap className="w-16 h-16 text-primary" />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">OSHA</span>
                  <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">Certificate</span>
                </div>
                <h3 className="font-heading font-bold text-xl mb-2">Electrical Safety for Construction</h3>
                <p className="text-sm text-text-light mb-4">OSHA 29 CFR 1926 Subpart K. 10 modules, 9 AI videos, 52 questions, ~90 minutes.</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-text-muted">90 min · 70% to pass</div>
                  <Link
                    to="/course"
                    className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
                  >
                    Start Course
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <span className="text-white text-xs font-bold">G</span>
            </div>
            <span>Granite Safety — Demo Platform</span>
          </div>
          <div>Content aligned with OSHA 29 CFR 1926 Subpart K and NFPA 70E</div>
        </div>
      </footer>
    </div>
  );
}
