import React, { useState } from "react";
import {
  Target,
  MessageSquare,
  User,
  FileText,
  CheckCircle,
  Star,
  ArrowRight,
  Zap,
  BarChart3,
  Shield,
  Clock,
  Users,
  Award,
  Briefcase,
  TrendingUp,
  Menu,
  X,
  Play,
  Check,
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Zap,
      title: "AI Content Generation",
      description: "Get personalized suggestions for every section of your resume",
      color: "from-[#219079] to-[#9BC56E]"
    },
    {
      icon: FileText,
      title: "Professional Templates",
      description: "Choose from modern, ATS-friendly templates designed by experts",
      color: "from-[#7056E4] to-[#9C77FF]"
    },
    {
      icon: Clock,
      title: "Instant Export",
      description: "Download your resume as PDF or Word document in seconds",
      color: "from-[#F47B20] to-[#FF9A42]"
    }
  ];

  const aiFeatures = [
    {
      icon: MessageSquare,
      title: "Narrative Storytelling",
      description: "Transform your experience into compelling stories that resonate with hiring managers"
    },
    {
      icon: BarChart3,
      title: "Quantifiable Achievements",
      description: "AI coaching to identify and articulate measurable impact in your roles"
    },
    {
      icon: Users,
      title: "Industry Customization",
      description: "Tailored content that speaks the language of your target industry and role"
    },
    {
      icon: Shield,
      title: "Bias Detection",
      description: "Advanced algorithms ensure your applications are free from unconscious bias"
    },
    {
      icon: Target,
      title: "ATS Alignment",
      description: "Mirror job language to increase compatibility with applicant tracking systems"
    },
    {
      icon: TrendingUp,
      title: "Faster Applications",
      description: "Accelerate your job search with reusable sections and smart autofill"
    }
  ];

  const coachingFeatures = [
    {
      icon: TrendingUp,
      title: "Predictive Career Pathing",
      description: "AI analyzes market trends to suggest optimal career moves and skills"
    },
    {
      icon: Briefcase,
      title: "Application Management",
      description: "Track applications, follow-ups, and interviews in one dashboard"
    },
    {
      icon: Award,
      title: "Skill Mapping & Learning",
      description: "Personalized learning roadmaps based on goals and market demand"
    },
    {
      icon: Play,
      title: "AI Interview Simulation",
      description: "Practice with realistic scenarios and get instant feedback"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      description: "Perfect for getting started",
      features: [
        "AI content suggestions",
        "ATS-friendly templates",
        "PDF & Word export",
        "Basic career assessment"
      ],
      buttonText: "Start Free",
      buttonStyle: "border border-[#E2E2E2] dark:border-[#404040] text-[#1E1E1E] dark:text-white hover:bg-[#F1F1F1] dark:hover:bg-[#333333]"
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo",
      description: "For serious job seekers",
      features: [
        "Cover letters & tailoring",
        "Application tracking dashboard",
        "Interview simulation (AI)",
        "Priority exports & sharing",
        "Advanced analytics"
      ],
      buttonText: "Start 14-Day Trial",
      buttonStyle: "bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white hover:from-[#1E8169] hover:to-[#8AB05E]",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For teams and organizations",
      features: [
        "SSO & advanced security",
        "Team coaching & analytics",
        "Custom templates & branding",
        "Dedicated support"
      ],
      buttonText: "Contact Sales",
      buttonStyle: "border border-[#E2E2E2] dark:border-[#404040] text-[#1E1E1E] dark:text-white hover:bg-[#F1F1F1] dark:hover:bg-[#333333]"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] font-inter">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm border-b border-[#EDEDED] dark:border-[#333333] z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-3">
                <Target size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-[#1E1E1E] dark:text-white">
                CareerAI
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#features" className="text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Features
              </a>
              <a href="#coaching" className="text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Coaching
              </a>
              <a href="#pricing" className="text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Pricing
              </a>
              <a 
                href="/assessment"
                className="bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-6 py-2 rounded-2xl font-semibold hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200"
              >
                Get Started
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] rounded-2xl transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-[#EDEDED] dark:border-[#333333] py-4 space-y-4">
              <a href="#features" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Features
              </a>
              <a href="#coaching" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Coaching
              </a>
              <a href="#pricing" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                Pricing
              </a>
              <a 
                href="/assessment"
                className="block w-full text-center bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-6 py-2 rounded-2xl font-semibold hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200"
              >
                Get Started
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-[#F8F9FA] dark:bg-[#262626] rounded-full text-sm font-medium text-[#219079] dark:text-[#4DD0B1] mb-6">
                <Target size={16} className="mr-2" />
                Build Your Career Foundation with AI-Powered Guidance
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-[#1E1E1E] dark:text-white mb-6 leading-tight">
                Unlock Your Career Potential with{" "}
                <span className="bg-gradient-to-r from-[#219079] to-[#9BC56E] bg-clip-text text-transparent">
                  CareerAI
                </span>
              </h1>
              
              <p className="text-xl text-[#70757F] dark:text-[#A8ADB4] mb-8 leading-relaxed">
                Revolutionize your job search and career growth with personalized AI guidance, 
                ATS-friendly resumes, and expert career coaching for the modern professional.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="/assessment"
                  className="bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200 text-center"
                >
                  Start Building Resume
                </a>
                <a 
                  href="/chat"
                  className="border border-[#E2E2E2] dark:border-[#404040] text-[#1E1E1E] dark:text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-all duration-200 text-center"
                >
                  Try AI Coach
                </a>
              </div>
              
              <div className="flex items-center text-sm text-[#70757F] dark:text-[#A8ADB4]">
                <CheckCircle size={16} className="text-green-500 mr-2" />
                14-Day Free Trial • No Credit Card Required
              </div>
            </div>
            
            {/* Hero Image/Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#219079]/10 to-[#9BC56E]/10 rounded-3xl p-8 lg:p-12">
                <div className="relative">
                  {/* Mock AI Robot Illustration */}
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#219079] to-[#9BC56E] rounded-full flex items-center justify-center mb-6">
                    <Target size={48} className="text-white" />
                  </div>
                  
                  {/* Mock Interface Cards */}
                  <div className="space-y-4">
                    <div className="bg-white dark:bg-[#1E1E1E] p-4 rounded-2xl shadow-sm border border-[#F0F0F0] dark:border-[#333333]">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="text-xs font-semibold text-[#1E1E1E] dark:text-white mb-2">INTERVIEW PREP</div>
                      <div className="w-full bg-[#F0F0F0] dark:bg-[#333333] h-2 rounded-full mb-2">
                        <div className="bg-gradient-to-r from-[#219079] to-[#9BC56E] h-2 rounded-full w-[75%]"></div>
                      </div>
                      <div className="text-xs text-[#70757F] dark:text-[#A8ADB4]">Practice with AI feedback</div>
                    </div>
                    
                    <div className="bg-white dark:bg-[#1E1E1E] p-4 rounded-2xl shadow-sm border border-[#F0F0F0] dark:border-[#333333]">
                      <div className="text-xs font-semibold text-[#1E1E1E] dark:text-white mb-2">COACH AI</div>
                      <div className="text-xs text-[#70757F] dark:text-[#A8ADB4] mb-2">AI-powered career guidance</div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-gradient-to-br from-[#219079] to-[#9BC56E] rounded-full mr-2"></div>
                        <div className="text-xs text-[#1E1E1E] dark:text-white">Ready to help!</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-6 lg:px-8 bg-[#F8F9FA] dark:bg-[#1E1E1E]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#1E1E1E] dark:text-white mb-6">
              Everything You Need to Excel
            </h2>
            <p className="text-xl text-[#70757F] dark:text-[#A8ADB4] max-w-3xl mx-auto">
              From AI-powered resume building to personalized career coaching, 
              we provide all the tools for your career success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white dark:bg-[#121212] rounded-3xl p-8 border border-[#F0F0F0] dark:border-[#333333]">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#70757F] dark:text-[#A8ADB4] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
          
          {/* AI Features Grid */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#219079]/10 to-[#9BC56E]/10 rounded-full text-sm font-medium text-[#219079] dark:text-[#4DD0B1] mb-6">
              Hyper-Personalized Resume & Cover Letters
            </div>
            <h3 className="text-2xl lg:text-4xl font-bold text-[#1E1E1E] dark:text-white mb-4">
              Our AI crafts compelling narratives that showcase your unique value
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white dark:bg-[#121212] rounded-2xl p-6 border border-[#F0F0F0] dark:border-[#333333]">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#7056E4] to-[#9C77FF] flex items-center justify-center mb-4">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-[#70757F] dark:text-[#A8ADB4] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coaching Section */}
      <section id="coaching" className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#1E1E1E] dark:text-white mb-6">
              Proactive Career Coaching
            </h2>
            <p className="text-xl text-[#70757F] dark:text-[#A8ADB4] max-w-3xl mx-auto">
              Get ahead with predictive insights and end-to-end career management powered by AI.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {coachingFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white dark:bg-[#1E1E1E] rounded-3xl p-8 border border-[#F0F0F0] dark:border-[#333333]">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#FF9A42] flex items-center justify-center mb-6">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#70757F] dark:text-[#A8ADB4] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
          
          {/* Dashboard Preview */}
          <div className="bg-gradient-to-br from-[#219079]/5 to-[#9BC56E]/5 rounded-3xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1E1E1E] dark:text-white mb-4">
                Your Career Command Center
              </h3>
              <p className="text-lg text-[#70757F] dark:text-[#A8ADB4]">
                Track progress, manage applications, and accelerate skills development
              </p>
            </div>
            
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-8 border border-[#F0F0F0] dark:border-[#333333]">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xl font-bold text-[#1E1E1E] dark:text-white">Overview</h4>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    Live
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#219079] dark:text-[#4DD0B1] mb-2">12</div>
                  <div className="text-sm text-[#70757F] dark:text-[#A8ADB4]">Applications</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#219079] dark:text-[#4DD0B1] mb-2">8</div>
                  <div className="text-sm text-[#70757F] dark:text-[#A8ADB4]">Skills Tracking</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#219079] dark:text-[#4DD0B1] mb-2">4</div>
                  <div className="text-sm text-[#70757F] dark:text-[#A8ADB4]">Interviews Scheduled</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-[#1E1E1E] dark:text-white mb-3">Recent Activity</h5>
                  <div className="space-y-2 text-sm text-[#70757F] dark:text-[#A8ADB4]">
                    <div className="flex justify-between">
                      <span>Applied to Senior Developer at TechCorp</span>
                      <span>2 hours ago</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Completed React Advanced Course</span>
                      <span>1 day ago</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-semibold text-[#1E1E1E] dark:text-white mb-3">AI Recommendations</h5>
                  <div className="bg-[#F8F9FA] dark:bg-[#262626] p-4 rounded-2xl">
                    <div className="flex items-center mb-2">
                      <div className="text-sm font-medium text-[#1E1E1E] dark:text-white">Optimize LinkedIn Profile</div>
                      <div className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded">high</div>
                    </div>
                    <div className="text-xs text-[#70757F] dark:text-[#A8ADB4]">Add 3 key skills to increase visibility</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-6 lg:px-8 bg-[#F8F9FA] dark:bg-[#1E1E1E]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#1E1E1E] dark:text-white mb-6">
              Choose the plan that fits your journey
            </h2>
            <p className="text-xl text-[#70757F] dark:text-[#A8ADB4]">
              Start free and upgrade as your career accelerates
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`relative bg-white dark:bg-[#121212] rounded-3xl p-8 border transition-all duration-200 hover:shadow-lg ${
                plan.popular 
                  ? 'border-[#219079] dark:border-[#4DD0B1] shadow-lg scale-105' 
                  : 'border-[#F0F0F0] dark:border-[#333333] hover:border-[#D6D6D6] dark:hover:border-[#404040]'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-4 py-1 rounded-full text-sm font-medium">
                      Recommended
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-[#1E1E1E] dark:text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-[#1E1E1E] dark:text-white">{plan.price}</span>
                    <span className="text-[#70757F] dark:text-[#A8ADB4] ml-1">{plan.period}</span>
                  </div>
                  <p className="text-[#70757F] dark:text-[#A8ADB4]">{plan.description}</p>
                </div>
                
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <Check size={16} className="text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-[#1E1E1E] dark:text-white text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full py-3 px-6 rounded-2xl font-semibold transition-all duration-200 ${plan.buttonStyle}`}>
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1E1E1E] dark:text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-[#70757F] dark:text-[#A8ADB4] mb-8">
            Join thousands of professionals who have accelerated their careers with AI-powered insights and personalized coaching.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a 
              href="/assessment"
              className="bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200"
            >
              Start Free Trial
            </a>
            <a 
              href="/chat"
              className="border border-[#E2E2E2] dark:border-[#404040] text-[#1E1E1E] dark:text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-all duration-200"
            >
              Book Demo
            </a>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#70757F] dark:text-[#A8ADB4]">
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              14-Day Free Trial
            </div>
            <div className="flex items-center">
              <Shield size={16} className="text-green-500 mr-2" />
              Privacy Protected
            </div>
            <div className="flex items-center">
              <Users size={16} className="text-green-500 mr-2" />
              Expert Support 24/7
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F8F9FA] dark:bg-[#1E1E1E] border-t border-[#EDEDED] dark:border-[#333333] py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-3">
                  <Target size={18} className="text-white" />
                </div>
                <span className="text-xl font-bold text-[#1E1E1E] dark:text-white">CareerAI</span>
              </div>
              <p className="text-[#70757F] dark:text-[#A8ADB4] leading-relaxed">
                Empowering careers with artificial intelligence and personalized coaching.
              </p>
            </div>
            
            {/* Product */}
            <div>
              <h3 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-4">Product</h3>
              <div className="space-y-3">
                <a href="/resume" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Resume Builder
                </a>
                <a href="/" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Career Dashboard
                </a>
                <a href="/assessment" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Career Assessment
                </a>
                <a href="/interview" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Interview Prep
                </a>
              </div>
            </div>
            
            {/* Company */}
            <div>
              <h3 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-4">Company</h3>
              <div className="space-y-3">
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  About Us
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Careers
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Press
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </div>
            
            {/* Support */}
            <div>
              <h3 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-4">Support</h3>
              <div className="space-y-3">
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Help Center
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="block text-[#70757F] dark:text-[#A8ADB4] hover:text-[#1E1E1E] dark:hover:text-white transition-colors">
                  Security
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-[#EDEDED] dark:border-[#333333] pt-8 text-center">
            <p className="text-[#70757F] dark:text-[#A8ADB4]">
              © 2024 CareerAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}