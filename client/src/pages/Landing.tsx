import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LoginForm } from '@/components/LoginForm';
import { RegisterForm } from '@/components/RegisterForm';
import { Target, Briefcase, Rocket, ArrowRight, Home, Info, Mail, FileText, LogIn, CheckCircle2, Users, TrendingUp, Award, BookOpen, MessageSquare, Zap, Shield, Globe, Star, BarChart3, Lightbulb } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const stepIcons = [Target, Briefcase, Rocket];

export default function Landing() {
  const { t } = useTranslation();
  const { user, login, loginWithEmail, register, isLoading, error, setError } = useAuth();
  const [, setLocation] = useLocation();
  const [authError, setAuthError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 6);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      icon: Target,
      title: t('landing.steps.step1.title'),
      description: t('landing.steps.step1.description'),
    },
    {
      icon: Briefcase,
      title: t('landing.steps.step2.title'),
      description: t('landing.steps.step2.description'),
    },
    {
      icon: Rocket,
      title: t('landing.steps.step3.title'),
      description: t('landing.steps.step3.description'),
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Smart Learning Path',
      description: 'Personalized curriculum adapted to your career goals and learning pace',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Interview Preparation',
      description: 'AI-powered mock interviews with real-time feedback and improvement tracking',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FileText,
      title: 'Professional CV Builder',
      description: 'Create stunning, ATS-friendly resumes with industry-specific templates',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Track your growth with detailed metrics and actionable insights',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: MessageSquare,
      title: 'Mentorship Network',
      description: 'Connect with industry professionals and get guidance from experts',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Award,
      title: 'Skill Certification',
      description: 'Earn recognized certificates to showcase your achievements',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  const benefits = [
    { icon: Zap, text: 'Fast-track your career in weeks, not years' },
    { icon: Shield, text: '100% personalized learning experience' },
    { icon: Globe, text: 'Access from anywhere, anytime' },
    { icon: Star, text: 'Join 10,000+ successful graduates' },
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '95%', label: 'Success Rate' },
    { value: '50K+', label: 'CVs Created' },
    { value: '24/7', label: 'Support' },
  ];

  // If user is logged in, redirect to dashboard
  if (user) {
    setLocation('/dashboard');
    return null;
  }

  const handleLogin = async (data: { email: string; password: string }) => {
    try {
      setAuthError(null);
      await loginWithEmail(data.email, data.password);
      setDialogOpen(false);
      setLocation('/dashboard');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const handleRegister = async (data: { name: string; email: string; password: string }) => {
    try {
      setAuthError(null);
      await register(data.name, data.email, data.password);
      setDialogOpen(false);
      setLocation('/dashboard');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-background via-background to-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
              <span className="text-primary-foreground font-bold text-sm">1K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">firsthousand</span>
              <span className="text-[10px] text-muted-foreground leading-none mt-0.5 font-medium">Career Builder</span>
            </div>
          </Link>
          
          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              <Info className="w-4 h-4" />
              <span>Features</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' })}>
              <FileText className="w-4 h-4" />
              <span>Get Started</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </Button>
          </nav>

          <div className="flex items-center gap-2">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md hover:shadow-lg transition-all">
                  <LogIn className="w-4 h-4" />
                  <span className="font-medium">Login</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden">
                <DialogHeader className="px-6 pt-6 pb-2">
                  <DialogTitle className="text-2xl font-bold">Welcome Back</DialogTitle>
                  <DialogDescription>
                    Sign in to your account or create a new one to get started
                  </DialogDescription>
                </DialogHeader>
                <div className="px-6 pb-6">
                  <Tabs defaultValue="login" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="login">Login</TabsTrigger>
                      <TabsTrigger value="register">Register</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="login" className="space-y-4 mt-0">
                      <LoginForm 
                        onSubmit={handleLogin}
                        isLoading={isLoading}
                        error={authError}
                      />
                    </TabsContent>
                    
                    <TabsContent value="register" className="space-y-4 mt-0">
                      <RegisterForm 
                        onSubmit={handleRegister}
                        isLoading={isLoading}
                        error={authError}
                      />
                    </TabsContent>
                  </Tabs>

                  <Separator className="my-6" />

                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => { setDialogOpen(false); login(); }}
                    className="w-full gap-2"
                    disabled={isLoading}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    {t('landing.hero.loginGoogle')}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="relative py-24 md:py-40 overflow-hidden">
          {/* Animated Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10 -z-10" />
          <div 
            className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" 
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          />
          <div 
            className="absolute bottom-20 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse" 
            style={{ animationDelay: '1s', transform: `translateY(${scrollY * -0.2}px)` }} 
          />
          <div 
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse" 
            style={{ animationDelay: '2s', transform: `translate(-50%, -50%) scale(${1 + scrollY * 0.0005})` }} 
          />
          
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
                <Rocket className="w-4 h-4 text-primary animate-bounce" />
                <span className="text-sm font-medium text-primary">{t('landing.hero.badge')}</span>
              </div>
              
              <h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight animate-fade-in-up"
                data-testid="text-hero-title"
              >
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  {t('landing.hero.title')}
                </span>
              </h1>
              
              <p 
                className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up"
                data-testid="text-hero-subtitle"
                style={{ animationDelay: '0.2s' }}
              >
                {t('landing.hero.subtitle')}
              </p>

              {/* Purpose Statement */}
              <div className="mb-12 p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  <Lightbulb className="w-5 h-5 inline-block text-primary mr-2" />
                  FirstHousand is your <strong className="text-primary">all-in-one career acceleration platform</strong>. 
                  We combine intelligent learning paths, professional CV building, interview preparation, 
                  and skill tracking to help you land your dream job faster than ever before.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up mb-12" style={{ animationDelay: '0.4s' }}>
                <Button 
                  size="lg" 
                  className="gap-2 px-10 py-6 text-lg font-semibold bg-gradient-to-r from-primary via-primary/90 to-primary/80 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
                  onClick={() => setDialogOpen(true)}
                  data-testid="button-get-started"
                >
                  {t('landing.cta')}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="gap-2 px-10 py-6 text-lg font-semibold border-2 hover:bg-accent hover:scale-105 transition-all duration-300"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Info className="w-5 h-5" />
                  {t('landing.hero.learnMore')}
                </Button>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.6s' }}>
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                    <benefit.icon className="w-4 h-4 text-primary" />
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three simple steps to accelerate your career journey
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {steps.map((step, index) => (
                <Card 
                  key={index} 
                  className="relative overflow-visible hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                  data-testid={`card-step-${index + 1}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="pt-8 pb-6 px-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-lg group-hover:scale-110 transition-transform">
                        {index + 1}
                      </div>
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-4 mt-2 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                        <step.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Comprehensive Features Section */}
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A complete toolkit designed to accelerate your career growth and job search
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className={`relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 group cursor-pointer ${
                    activeFeature === index ? 'ring-2 ring-primary shadow-xl scale-105' : ''
                  }`}
                  onClick={() => setActiveFeature(index)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                  <div className="absolute top-4 right-4">
                    <div className={`w-2 h-2 rounded-full ${activeFeature === index ? 'bg-primary animate-ping' : 'bg-muted'}`} />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials / Success Stories Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands who have transformed their careers with FirstHousand
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  name: 'Sarah Johnson',
                  role: 'Software Engineer at Google',
                  quote: 'FirstHousand helped me land my dream job in just 3 months. The interview prep was invaluable!',
                  avatar: 'SJ',
                },
                {
                  name: 'Michael Chen',
                  role: 'Product Manager at Amazon',
                  quote: 'The CV builder created a professional resume that got me 5x more interviews than before.',
                  avatar: 'MC',
                },
                {
                  name: 'Emily Rodriguez',
                  role: 'Data Scientist at Meta',
                  quote: 'Amazing platform! The personalized learning path adapted perfectly to my schedule and goals.',
                  avatar: 'ER',
                },
              ].map((testimonial, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-bold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose FirstHousand?</h2>
                  <div className="space-y-4">
                    {[
                      {
                        icon: CheckCircle2,
                        title: 'Proven Results',
                        description: '95% of our users get job offers within 3 months',
                      },
                      {
                        icon: BarChart3,
                        title: 'Data-Driven Approach',
                        description: 'AI-powered insights track your progress and optimize your learning',
                      },
                      {
                        icon: Users,
                        title: 'Expert Community',
                        description: 'Learn from industry professionals and connect with peers',
                      },
                      {
                        icon: Zap,
                        title: 'Fast & Efficient',
                        description: 'Accelerate your career growth with our streamlined process',
                      },
                    ].map((item, index) => (
                      <div key={index} className="flex gap-4 p-4 rounded-lg hover:bg-background transition-colors duration-300 group">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <item.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-primary mb-4">1000+</div>
                      <div className="text-xl text-muted-foreground">Companies Hiring</div>
                      <div className="text-xl text-muted-foreground">Our Graduates</div>
                      <div className="mt-8 flex justify-center gap-4 flex-wrap">
                        {['Google', 'Amazon', 'Meta', 'Apple', 'Microsoft', 'Netflix'].map((company, index) => (
                          <div 
                            key={index} 
                            className="px-4 py-2 rounded-lg bg-background border border-border text-sm font-medium hover:border-primary transition-colors"
                          >
                            {company}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="get-started" className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-primary/5">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg mb-6">
                <Rocket className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('landing.readyToStart.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {t('landing.readyToStart.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="gap-2 px-8 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md hover:shadow-lg transition-all"
                  onClick={() => setDialogOpen(true)}
                >
                  <LogIn className="w-5 h-5" />
                  <span className="font-semibold">Get Started Now</span>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="gap-2 px-8"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Info className="w-5 h-5" />
                  <span className="font-semibold">Learn More</span>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                No credit card required • Free to start • Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">{t('landing.contact.title')}</h2>
            <p className="text-muted-foreground mb-8">
              {t('landing.contact.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" className="gap-2">
                <Mail className="w-4 h-4" />
                <span>contact@firsthousand.com</span>
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Info className="w-4 h-4" />
                <span>{t('landing.contact.learnMore')}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-md">
                  <span className="text-primary-foreground font-bold text-xs">1K</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold leading-none bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">firsthousand</span>
                  <span className="text-[10px] text-muted-foreground leading-none mt-0.5">Career Builder</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('landing.footer.brand')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">{t('landing.footer.quickLinks')}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-primary transition-colors">{t('landing.footer.home')}</button></li>
                <li><button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">{t('landing.footer.features')}</button></li>
                <li><button onClick={() => document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">{t('landing.footer.getStarted')}</button></li>
                <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">{t('landing.footer.contact')}</button></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-4">{t('landing.footer.resources')}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4">{t('landing.footer.company')}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t('landing.footer.about')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('landing.footer.privacy')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('landing.footer.terms')}</a></li>
              </ul>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} firsthousand Corporation. {t('landing.footer.copyright')}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">{t('landing.footer.privacy')}</a>
              <a href="#" className="hover:text-primary transition-colors">{t('landing.footer.terms')}</a>
              <a href="#" className="hover:text-primary transition-colors">{t('landing.footer.cookies')}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
