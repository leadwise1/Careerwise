import React, { useState } from "react";
import {
  Home,
  MessageSquare,
  User,
  Briefcase,
  Target,
  FileText,
  TrendingUp,
  Settings,
  Crown,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  BarChart3,
  Lightbulb,
  Heart,
  Zap,
  Menu,
  X,
} from "lucide-react";

export default function CareerAssessmentPage() {
  const [activeNav, setActiveNav] = useState("Career Assessment");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navItems = [
    { icon: Home, label: "Dashboard", id: "dashboard", href: "/" },
    { icon: MessageSquare, label: "AI Coach Chat", id: "chat", href: "/chat" },
    { icon: User, label: "Career Assessment", id: "assessment", href: "/assessment" },
    { icon: Briefcase, label: "Job Search", id: "jobs", href: "/jobs" },
    { icon: Target, label: "Interview Prep", id: "interview", href: "/interview" },
    { icon: FileText, label: "Resume Builder", id: "resume", href: "/resume" },
    { icon: TrendingUp, label: "Progress Tracker", id: "progress", href: "/progress" },
  ];

  const assessmentSteps = [
    {
      title: "Current Situation",
      description: "Tell us about your current career status",
      questions: [
        {
          id: "current_role",
          question: "What is your current job title?",
          type: "text",
          placeholder: "e.g., Software Developer, Marketing Manager"
        },
        {
          id: "experience_level",
          question: "What is your experience level?",
          type: "select",
          options: [
            { value: "entry", label: "Entry Level (0-2 years)" },
            { value: "mid", label: "Mid Level (2-5 years)" },
            { value: "senior", label: "Senior Level (5-10 years)" },
            { value: "executive", label: "Executive Level (10+ years)" }
          ]
        },
        {
          id: "industry",
          question: "What industry do you work in?",
          type: "select",
          options: [
            { value: "technology", label: "Technology" },
            { value: "healthcare", label: "Healthcare" },
            { value: "finance", label: "Finance & Banking" },
            { value: "marketing", label: "Marketing & Advertising" },
            { value: "education", label: "Education" },
            { value: "consulting", label: "Consulting" },
            { value: "retail", label: "Retail & E-commerce" },
            { value: "manufacturing", label: "Manufacturing" },
            { value: "other", label: "Other" }
          ]
        }
      ]
    },
    {
      title: "Skills & Strengths",
      description: "Help us understand your abilities and what you excel at",
      questions: [
        {
          id: "top_skills",
          question: "What are your top 5 skills? (Separate with commas)",
          type: "textarea",
          placeholder: "e.g., JavaScript, Project Management, Communication, Data Analysis, Leadership"
        },
        {
          id: "strongest_areas",
          question: "Which areas are you strongest in?",
          type: "checkbox",
          options: [
            { value: "technical", label: "Technical/Programming" },
            { value: "leadership", label: "Leadership & Management" },
            { value: "communication", label: "Communication & Presentation" },
            { value: "creative", label: "Creative & Design" },
            { value: "analytical", label: "Data Analysis & Problem Solving" },
            { value: "sales", label: "Sales & Business Development" },
            { value: "operations", label: "Operations & Process Improvement" }
          ]
        }
      ]
    },
    {
      title: "Career Goals",
      description: "Share your aspirations and where you want to go",
      questions: [
        {
          id: "career_goals",
          question: "What are your main career goals for the next 2-3 years?",
          type: "textarea",
          placeholder: "Describe your career aspirations, desired roles, or areas you want to grow in"
        },
        {
          id: "preferred_work_style",
          question: "What work environment do you prefer?",
          type: "select",
          options: [
            { value: "remote", label: "Fully Remote" },
            { value: "hybrid", label: "Hybrid (Mix of remote and office)" },
            { value: "office", label: "In-person Office" },
            { value: "flexible", label: "Flexible - No preference" }
          ]
        },
        {
          id: "salary_expectations",
          question: "What is your target salary range?",
          type: "select",
          options: [
            { value: "under_50k", label: "Under $50,000" },
            { value: "50k_75k", label: "$50,000 - $75,000" },
            { value: "75k_100k", label: "$75,000 - $100,000" },
            { value: "100k_150k", label: "$100,000 - $150,000" },
            { value: "150k_200k", label: "$150,000 - $200,000" },
            { value: "over_200k", label: "Over $200,000" }
          ]
        }
      ]
    },
    {
      title: "Work Values",
      description: "What matters most to you in your career?",
      questions: [
        {
          id: "work_values",
          question: "Rank these work values by importance to you:",
          type: "ranking",
          options: [
            { value: "growth", label: "Professional Growth & Learning" },
            { value: "balance", label: "Work-Life Balance" },
            { value: "compensation", label: "High Compensation" },
            { value: "impact", label: "Making a Meaningful Impact" },
            { value: "flexibility", label: "Flexibility & Autonomy" },
            { value: "stability", label: "Job Security & Stability" },
            { value: "innovation", label: "Innovation & Creativity" },
            { value: "collaboration", label: "Team Collaboration" }
          ]
        }
      ]
    }
  ];

  const handleResponse = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call to analyze responses and generate results
    setTimeout(() => {
      setShowResults(true);
      setIsSubmitting(false);
    }, 2000);
  };

  const mockResults = {
    overall_score: 85,
    personality_type: "Strategic Innovator",
    recommended_roles: [
      "Senior Software Engineer",
      "Technical Lead",
      "Product Manager",
      "Engineering Manager"
    ],
    strengths: [
      "Strong technical problem-solving abilities",
      "Natural leadership tendencies",
      "Excellent analytical thinking",
      "Growth-oriented mindset"
    ],
    development_areas: [
      "Public speaking and presentation skills",
      "Strategic business thinking",
      "Team management experience"
    ],
    career_path_recommendations: [
      {
        path: "Technical Leadership Track",
        description: "Progress from Senior Engineer → Tech Lead → Engineering Manager",
        timeline: "2-3 years",
        next_steps: ["Seek mentorship opportunities", "Lead a project team", "Develop management skills"]
      },
      {
        path: "Product Management Track", 
        description: "Transition to Product Manager role leveraging technical background",
        timeline: "1-2 years",
        next_steps: ["Take product management courses", "Work closely with PM team", "Build business acumen"]
      }
    ]
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] font-inter">
        {/* Sidebar and mobile header similar to other pages... */}
        <div className="lg:ml-60 pt-20 lg:pt-0">
          <div className="px-6 py-6 lg:px-12 lg:py-12">
            {/* Results Header */}
            <div className="text-center mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#219079] to-[#9BC56E] flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-[#1E1E1E] dark:text-white mb-4">
                Your Career Assessment Results
              </h1>
              <p className="text-lg text-[#70757F] dark:text-[#A8ADB4]">
                Based on your responses, here's your personalized career analysis
              </p>
            </div>

            {/* Results Grid */}
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Overall Score */}
              <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-8 text-center">
                <h3 className="text-2xl font-bold text-[#1E1E1E] dark:text-white mb-4">
                  Career Readiness Score
                </h3>
                <div className="text-6xl font-bold text-[#219079] dark:text-[#4DD0B1] mb-4">
                  {mockResults.overall_score}
                </div>
                <div className="w-full bg-[#F0F0F0] dark:bg-[#333333] rounded-full h-3 mb-4">
                  <div 
                    className="bg-gradient-to-r from-[#219079] to-[#9BC56E] h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${mockResults.overall_score}%` }}
                  ></div>
                </div>
                <p className="text-[#6B6E73] dark:text-[#A8ADB4]">
                  Excellent career readiness with strong potential for growth
                </p>
              </div>

              {/* Career Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recommended Roles */}
                <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#7056E4] to-[#9C77FF] flex items-center justify-center mr-4">
                      <Briefcase size={24} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white">
                      Recommended Roles
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {mockResults.recommended_roles.map((role, index) => (
                      <div key={index} className="p-3 bg-[#F8F9FA] dark:bg-[#262626] rounded-2xl">
                        <p className="font-medium text-[#1E1E1E] dark:text-white">{role}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#219079] to-[#9BC56E] flex items-center justify-center mr-4">
                      <Zap size={24} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white">
                      Your Strengths
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {mockResults.strengths.map((strength, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle size={16} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <p className="text-sm text-[#1E1E1E] dark:text-white">{strength}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Career Paths */}
              <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#FF9A42] flex items-center justify-center mr-4">
                    <Target size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white">
                    Recommended Career Paths
                  </h3>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {mockResults.career_path_recommendations.map((path, index) => (
                    <div key={index} className="p-6 bg-[#F8F9FA] dark:bg-[#262626] rounded-2xl">
                      <h4 className="font-bold text-[#1E1E1E] dark:text-white mb-2">{path.path}</h4>
                      <p className="text-sm text-[#6B6E73] dark:text-[#A8ADB4] mb-3">{path.description}</p>
                      <div className="mb-3">
                        <span className="text-xs font-medium text-[#219079] dark:text-[#4DD0B1] bg-[#219079]/10 dark:bg-[#4DD0B1]/10 px-2 py-1 rounded-lg">
                          Timeline: {path.timeline}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1E1E1E] dark:text-white mb-2">Next Steps:</p>
                        <ul className="space-y-1">
                          {path.next_steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="text-xs text-[#6B6E73] dark:text-[#A8ADB4] flex items-start">
                              <ChevronRight size={12} className="mr-1 mt-0.5 flex-shrink-0" />
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] text-white px-8 py-4 rounded-2xl font-semibold hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200">
                  Start Career Action Plan
                </button>
                <button className="bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white px-8 py-4 rounded-2xl font-semibold border border-[#E2E2E2] dark:border-[#404040] hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-all duration-200">
                  Download Results PDF
                </button>
                <button 
                  onClick={() => window.location.href = '/chat'}
                  className="bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white px-8 py-4 rounded-2xl font-semibold border border-[#E2E2E2] dark:border-[#404040] hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-all duration-200"
                >
                  Discuss with AI Coach
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] font-inter">
      {/* Mobile Header and Sidebar - Similar to chat page */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white dark:bg-[#121212] border-b border-[#EDEDED] dark:border-[#333333] z-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="mr-3 p-1 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] active:bg-[#F1F1F1] dark:active:bg-[#333333] rounded-2xl transition-colors"
            >
              <Menu size={24} className="text-[#1E1E1E] dark:text-white" />
            </button>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-2">
                <Target size={16} className="text-white" />
              </div>
              <span className="text-lg font-bold text-[#1E1E1E] dark:text-white">
                CareerAI
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-[#121212] border-r border-[#EDEDED] dark:border-[#333333] transition-all duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 w-60`}
      >
        <div className="p-6 pt-8 h-full flex flex-col">
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-1 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] active:bg-[#F1F1F1] dark:active:bg-[#333333] rounded-2xl transition-colors"
          >
            <X size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
          </button>

          <div className="flex items-center mb-8">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-3">
              <Target size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-[#1E1E1E] dark:text-white">
              CareerAI
            </span>
          </div>

          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center px-4 py-3 rounded-2xl text-left transition-all duration-200 ${
                    isActive
                      ? "bg-[#F1F1F1] dark:bg-[#262626] text-[#1E1E1E] dark:text-white font-bold"
                      : "text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={`mr-3 ${isActive ? "text-[#1E1E1E] dark:text-white" : "text-[#A8ADB4] dark:text-[#70757F]"}`}
                  />
                  <span className="text-sm">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="space-y-2 pt-6 border-t border-[#EDEDED] dark:border-[#333333]">
            <button className="w-full flex items-center px-4 py-3 text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Settings size={18} className="mr-3 text-[#A8ADB4] dark:text-[#70757F]" />
              <span className="text-sm">Settings</span>
            </button>
            <button className="w-full flex items-center px-4 py-3 text-[#F47B20] dark:text-[#FF8C42] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Crown size={18} className="mr-3 text-[#F47B20] dark:text-[#FF8C42]" />
              <span className="text-sm">Upgrade Plan</span>
            </button>

            <div className="flex items-center pt-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div className="ml-3 flex-1">
                <div className="text-sm font-bold text-[#1E1E1E] dark:text-white">
                  John Doe
                </div>
                <div className="text-xs text-[#70757F] dark:text-[#A8ADB4]">
                  Software Developer
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-60 pt-20 lg:pt-0">
        <div className="px-6 py-6 lg:px-12 lg:py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-[#1E1E1E] dark:text-white mb-4">
              Career Assessment
            </h1>
            <p className="text-lg text-[#70757F] dark:text-[#A8ADB4] max-w-2xl mx-auto">
              Discover your strengths, interests, and ideal career paths with our comprehensive assessment
            </p>
          </div>

          {/* Progress Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-[#70757F] dark:text-[#A8ADB4]">
                Step {currentStep + 1} of {assessmentSteps.length}
              </span>
              <span className="text-sm font-medium text-[#70757F] dark:text-[#A8ADB4]">
                {Math.round(((currentStep + 1) / assessmentSteps.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-[#F0F0F0] dark:bg-[#333333] rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-[#219079] to-[#9BC56E] h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / assessmentSteps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Assessment Content */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#1E1E1E] dark:text-white mb-2">
                  {assessmentSteps[currentStep].title}
                </h2>
                <p className="text-[#70757F] dark:text-[#A8ADB4]">
                  {assessmentSteps[currentStep].description}
                </p>
              </div>

              <div className="space-y-8">
                {assessmentSteps[currentStep].questions.map((question, index) => (
                  <div key={question.id} className="space-y-4">
                    <label className="block text-lg font-semibold text-[#1E1E1E] dark:text-white">
                      {question.question}
                    </label>
                    
                    {question.type === 'text' && (
                      <input
                        type="text"
                        placeholder={question.placeholder}
                        value={responses[question.id] || ''}
                        onChange={(e) => handleResponse(question.id, e.target.value)}
                        className="w-full p-4 border border-[#E2E2E2] dark:border-[#404040] rounded-2xl bg-white dark:bg-[#262626] text-[#1E1E1E] dark:text-white placeholder-[#70757F] dark:placeholder-[#A8ADB4] focus:border-[#219079] dark:focus:border-[#4DD0B1] focus:outline-none transition-colors"
                      />
                    )}

                    {question.type === 'textarea' && (
                      <textarea
                        placeholder={question.placeholder}
                        value={responses[question.id] || ''}
                        onChange={(e) => handleResponse(question.id, e.target.value)}
                        rows={4}
                        className="w-full p-4 border border-[#E2E2E2] dark:border-[#404040] rounded-2xl bg-white dark:bg-[#262626] text-[#1E1E1E] dark:text-white placeholder-[#70757F] dark:placeholder-[#A8ADB4] focus:border-[#219079] dark:focus:border-[#4DD0B1] focus:outline-none transition-colors resize-none"
                      />
                    )}

                    {question.type === 'select' && (
                      <select
                        value={responses[question.id] || ''}
                        onChange={(e) => handleResponse(question.id, e.target.value)}
                        className="w-full p-4 border border-[#E2E2E2] dark:border-[#404040] rounded-2xl bg-white dark:bg-[#262626] text-[#1E1E1E] dark:text-white focus:border-[#219079] dark:focus:border-[#4DD0B1] focus:outline-none transition-colors"
                      >
                        <option value="">Select an option</option>
                        {question.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}

                    {question.type === 'checkbox' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {question.options.map((option) => (
                          <label
                            key={option.value}
                            className="flex items-center p-4 border border-[#E2E2E2] dark:border-[#404040] rounded-2xl hover:border-[#219079] dark:hover:border-[#4DD0B1] transition-colors cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={(responses[question.id] || []).includes(option.value)}
                              onChange={(e) => {
                                const currentValues = responses[question.id] || [];
                                const newValues = e.target.checked
                                  ? [...currentValues, option.value]
                                  : currentValues.filter(v => v !== option.value);
                                handleResponse(question.id, newValues);
                              }}
                              className="mr-3 w-5 h-5 text-[#219079] dark:text-[#4DD0B1] bg-white dark:bg-[#262626] border-[#E2E2E2] dark:border-[#404040] rounded focus:ring-[#219079] dark:focus:ring-[#4DD0B1]"
                            />
                            <span className="text-[#1E1E1E] dark:text-white">{option.label}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-12">
                <button
                  onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
                  disabled={currentStep === 0}
                  className="flex items-center px-6 py-3 bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white rounded-2xl font-semibold border border-[#E2E2E2] dark:border-[#404040] hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} className="mr-2" />
                  Previous
                </button>

                <button
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] text-white rounded-2xl font-semibold hover:from-[#1E8169] hover:to-[#8AB05E] dark:hover:from-[#3BC4A3] dark:hover:to-[#A8C75C] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Analyzing..."
                  ) : currentStep === assessmentSteps.length - 1 ? (
                    "Get Results"
                  ) : (
                    <>
                      Next
                      <ChevronRight size={20} className="ml-2" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}