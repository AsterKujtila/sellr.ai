"use client"

import { AnimatedSection } from "./animated-section"

// Google G Logo SVG
function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

// Whop Logo SVG
function WhopLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-13l6 5-6 5V7z"/>
    </svg>
  )
}

export function CTASection() {
  const handleGoogleAuth = () => {
    // Google OAuth redirect (demo - would need proper client_id in production)
    window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth?client_id=demo&redirect_uri=' + encodeURIComponent(window.location.origin) + '&response_type=code&scope=email%20profile'
  }

  const handleWhopAuth = () => {
    // Whop OAuth redirect
    window.location.href = 'https://whop.com/oauth'
  }

  return (
    <section className="py-20 md:py-28 px-6 bg-background">
      <div className="max-w-xl mx-auto text-center">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight mb-10">
            Get SELLR for free now.
          </h2>
        </AnimatedSection>

        {/* Auth Buttons */}
        <AnimatedSection animation="fadeInUp" delay={150}>
          <div className="flex flex-col gap-4 max-w-sm mx-auto">
            {/* Google Sign In */}
            <button 
              onClick={handleGoogleAuth}
              className="w-full px-8 py-4 bg-white text-foreground rounded-full text-lg font-semibold transition-all duration-400 hover:bg-gray-50 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 shadow-md flex items-center justify-center gap-3 border border-border"
            >
              <GoogleLogo />
              <span>Continue with Google</span>
            </button>
            
            {/* Whop Sign In */}
            <button 
              onClick={handleWhopAuth}
              className="w-full px-8 py-4 bg-foreground text-background rounded-full text-lg font-semibold transition-all duration-400 hover:bg-foreground/90 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 shadow-md flex items-center justify-center gap-3 relative overflow-hidden group"
            >
              <WhopLogo />
              <span className="relative z-10">Continue with Whop</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </div>
        </AnimatedSection>

        {/* Sign In Link */}
        <AnimatedSection animation="fadeIn" delay={300}>
          <p className="mt-6 text-sm text-muted-foreground">
            Already have an account?{" "}
            <a href="#" className="text-primary hover:underline transition-all duration-300 hover:text-primary/80">
              Sign in
            </a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
