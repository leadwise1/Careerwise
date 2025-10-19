import React, { useState, useEffect } from "react";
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
  Plus,
  Search,
  Bell,
  BookOpen,
  BarChart3,
  CheckCircle,
  Calendar,
  Star,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function HomePage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  const [recentProgress, setRecentProgress] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState({
    sessions: 0,
    applications: 0,
    interviews: 0,
  });
  const [loading, setLoading] = useState(true);

  // Mock user ID for now - in a real app this would come from authentication
  const userId = 1;

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch user data
        const userResponse = await fetch(`/api/users?id=${userId}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          setUserData(user);
        }

        // Fetch recent progress
        const progressResponse = await fetch(
          `/api/progress?user_id=${userId}&limit=3`,
        );
        if (progressResponse.ok) {
          const progress = await progressResponse.json();
          setRecentProgress(progress);
        }

        // Fetch job recommendations
        const jobsResponse = await fetch(
          `/api/job-recommendations?user_id=${userId}&limit=3`,
        );
        if (jobsResponse.ok) {
          const jobs = await jobsResponse.json();
          setRecommendations(jobs);
        }

        // Calculate weekly stats from progress data
        const allProgressResponse = await fetch(
          `/api/progress?user_id=${userId}&limit=50`,
        );
        if (allProgressResponse.ok) {
          const allProgress = await allProgressResponse.json();
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

          const weeklyActivities = allProgress.filter(
            (activity) => new Date(activity.completed_at) >= oneWeekAgo,
          );

          setWeeklyStats({
            sessions: weeklyActivities.length,
            applications: weeklyActivities.filter(
              (a) => a.activity_type === "job_application",
            ).length,
            interviews: weeklyActivities.filter(
              (a) => a.activity_type === "interview_practice",
            ).length,
          });
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [userId]);

  const navItems = [
    { icon: Home, label: "Dashboard", id: "dashboard", href: "/" },
    { icon: MessageSquare, label: "AI Coach Chat", id: "chat", href: "/chat" },
    {
      icon: User,
      label: "Career Assessment",
      id: "assessment",
      href: "/assessment",
    },
    { icon: Briefcase, label: "Job Search", id: "jobs", href: "/jobs" },
    {
      icon: Target,
      label: "Interview Prep",
      id: "interview",
      href: "/interview",
    },
    { icon: FileText, label: "Resume Builder", id: "resume", href: "/resume" },
    {
      icon: TrendingUp,
      label: "Progress Tracker",
      id: "progress",
      href: "/progress",
    },
  ];

  const quickActions = [
    {
      icon: MessageSquare,
      title: "Ask AI Coach",
      description: "Get personalized career guidance and advice instantly",
      color: "from-[#219079] to-[#9BC56E]",
      action: "chat",
      href: "/chat",
    },
    {
      icon: User,
      title: "Career Assessment",
      description: "Discover your strengths and ideal career paths",
      color: "from-[#7056E4] to-[#9C77FF]",
      action: "assessment",
      href: "/assessment",
    },
    {
      icon: Briefcase,
      title: "Find Jobs",
      description: "Browse AI-curated job recommendations",
      color: "from-[#F47B20] to-[#FF9A42]",
      action: "jobs",
      href: "/jobs",
    },
    {
      icon: Target,
      title: "Practice Interview",
      description: "Simulate interviews with AI feedback",
      color: "from-[#E74C3C] to-[#FF6B6B]",
      action: "interview",
      href: "/interview",
    },
  ];

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 day ago";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 14) return "1 week ago";
    return `${Math.floor(diffInDays / 7)} weeks ago`;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] font-inter">
      {/* Mobile Header */}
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
          <Bell size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-[#121212] border-r border-[#EDEDED] dark:border-[#333333] transition-all duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 w-60`}
      >
        <div className="p-6 pt-8 h-full flex flex-col">
          {/* Mobile Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-1 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] active:bg-[#F1F1F1] dark:active:bg-[#333333] rounded-2xl transition-colors"
          >
            <X size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
          </button>

          {/* Brand */}
          <div className="flex items-center mb-8">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-3">
              <Target size={16} className="text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-[#1E1E1E] dark:text-white">
                CareerAI
              </span>
            </div>
          </div>

          {/* Navigation */}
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

          {/* Bottom section */}
          <div className="space-y-2 pt-6 border-t border-[#EDEDED] dark:border-[#333333]">
            <button className="w-full flex items-center px-4 py-3 text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Settings
                size={18}
                className="mr-3 text-[#A8ADB4] dark:text-[#70757F]"
              />
              <span className="text-sm">Settings</span>
            </button>
            <button className="w-full flex items-center px-4 py-3 text-[#F47B20] dark:text-[#FF8C42] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Crown
                size={18}
                className="mr-3 text-[#F47B20] dark:text-[#FF8C42]"
              />
              <span className="text-sm">Upgrade Plan</span>
            </button>

            {/* User Profile */}
            <div className="flex items-center pt-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] flex items-center justify-center text-white font-bold">
                {userData
                  ? userData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                  : "JD"}
              </div>
              <div className="ml-3 flex-1">
                <div className="text-sm font-bold text-[#1E1E1E] dark:text-white">
                  {userData?.name || "John Doe"}
                </div>
                <div className="text-xs text-[#70757F] dark:text-[#A8ADB4]">
                  {userData?.current_role || "Software Developer"}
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
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1E1E] dark:text-white mb-2">
                Welcome back, {userData?.name?.split(" ")[0] || "John"}! 👋
              </h1>
              <p className="text-base lg:text-lg text-[#70757F] dark:text-[#A8ADB4]">
                Ready to take the next step in your career journey?
              </p>
            </div>
            <button
              onClick={() => (window.location.href = "/chat")}
              className="mt-4 lg:mt-0 bg-gradient-to-r from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] text-white px-6 py-3 rounded-2xl font-semibold text-sm flex items-center hover:from-[#1E8169] hover:to-[#8AB05E] dark:hover:from-[#3BC4A3] dark:hover:to-[#A8C75C] transition-all duration-200"
            >
              <Plus size={16} className="mr-2" />
              Start New Session
            </button>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E1E] dark:text-white mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <a
                    key={index}
                    href={action.href}
                    className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6 hover:border-[#D6D6D6] dark:hover:border-[#404040] hover:shadow-md dark:hover:shadow-none dark:hover:bg-[#262626] active:border-[#BEBEBE] dark:active:border-[#505050] transition-all duration-200 cursor-pointer group block"
                  >
                    <div className="mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-r ${action.color}`}
                      >
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#1E1E1E] dark:text-white mb-2">
                      {action.title}
                    </h3>
                    <p className="text-sm text-[#6B6E73] dark:text-[#A8ADB4] leading-relaxed mb-4">
                      {action.description}
                    </p>
                    <div className="flex items-center text-[#219079] dark:text-[#4DD0B1] text-sm font-medium">
                      Get Started
                      <ArrowRight
                        size={16}
                        className="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Progress Overview */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-[#1E1E1E] dark:text-white">
                    Recent Activity
                  </h3>
                  <a
                    href="/progress"
                    className="text-[#219079] dark:text-[#4DD0B1] text-sm font-medium hover:underline"
                  >
                    View All
                  </a>
                </div>
                <div className="space-y-4">
                  {loading ? (
                    // Loading state
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="flex items-start p-4 bg-[#F8F9FA] dark:bg-[#262626] rounded-2xl animate-pulse"
                        >
                          <div className="w-10 h-10 rounded-2xl bg-gray-300 dark:bg-gray-600 mr-4"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : recentProgress.length > 0 ? (
                    recentProgress.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start p-4 bg-[#F8F9FA] dark:bg-[#262626] rounded-2xl"
                      >
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center mr-4 ${
                            item.status === "completed"
                              ? "bg-green-100 dark:bg-green-900"
                              : "bg-blue-100 dark:bg-blue-900"
                          }`}
                        >
                          {item.status === "completed" ? (
                            <CheckCircle
                              size={20}
                              className="text-green-600 dark:text-green-400"
                            />
                          ) : (
                            <Calendar
                              size={20}
                              className="text-blue-600 dark:text-blue-400"
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#1E1E1E] dark:text-white mb-1">
                            {item.activity_title}
                          </h4>
                          <p className="text-sm text-[#6B6E73] dark:text-[#A8ADB4] mb-2">
                            {item.description}
                          </p>
                          <span className="text-xs text-[#70757F] dark:text-[#A8ADB4]">
                            {formatTimeAgo(item.completed_at)}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-[#6B6E73] dark:text-[#A8ADB4]">
                        No recent activity. Start your career journey today!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Career Stats */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                <h3 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-4">
                  Career Score
                </h3>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#219079] dark:text-[#4DD0B1] mb-2">
                    {userData?.career_score || 85}
                  </div>
                  <div className="text-sm text-[#6B6E73] dark:text-[#A8ADB4] mb-4">
                    Overall career readiness
                  </div>
                  <div className="w-full bg-[#F0F0F0] dark:bg-[#333333] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#219079] to-[#9BC56E] h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${userData?.career_score || 85}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6">
                <h3 className="text-lg font-bold text-[#1E1E1E] dark:text-white mb-4">
                  This Week
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B6E73] dark:text-[#A8ADB4]">
                      Sessions
                    </span>
                    <span className="font-semibold text-[#1E1E1E] dark:text-white">
                      {loading ? "-" : weeklyStats.sessions}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B6E73] dark:text-[#A8ADB4]">
                      Applications
                    </span>
                    <span className="font-semibold text-[#1E1E1E] dark:text-white">
                      {loading ? "-" : weeklyStats.applications}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B6E73] dark:text-[#A8ADB4]">
                      Interviews
                    </span>
                    <span className="font-semibold text-[#1E1E1E] dark:text-white">
                      {loading ? "-" : weeklyStats.interviews}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Recommendations */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E1E] dark:text-white">
                Recommended Jobs
              </h2>
              <a
                href="/jobs"
                className="text-[#219079] dark:text-[#4DD0B1] text-sm font-medium hover:underline"
              >
                View All Jobs
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {loading ? (
                // Loading state for job recommendations
                [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6 animate-pulse"
                  >
                    <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                    <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  </div>
                ))
              ) : recommendations.length > 0 ? (
                recommendations.map((job, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-[#1E1E1E] border border-[#F0F0F0] dark:border-[#333333] rounded-3xl p-6 hover:border-[#D6D6D6] dark:hover:border-[#404040] hover:shadow-md dark:hover:shadow-none transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-[#1E1E1E] dark:text-white mb-1">
                          {job.job_title}
                        </h3>
                        <p className="text-sm text-[#6B6E73] dark:text-[#A8ADB4] mb-2">
                          {job.company_name}
                        </p>
                        <p className="text-sm text-[#70757F] dark:text-[#A8ADB4]">
                          {job.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-[#219079] dark:text-[#4DD0B1] text-sm font-medium mb-2">
                          <Star size={14} className="mr-1" />
                          {job.match_score}% Match
                        </div>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-[#1E1E1E] dark:text-white">
                        {job.salary_range}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        // Mark as viewed
                        fetch("/api/job-recommendations", {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ id: job.id, is_viewed: true }),
                        });
                      }}
                      className="w-full bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white py-3 rounded-2xl font-medium text-sm hover:bg-[#F1F1F1] dark:hover:bg-[#333333] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-8">
                  <p className="text-[#6B6E73] dark:text-[#A8ADB4]">
                    No job recommendations yet. Complete your career assessment
                    to get personalized job matches!
                  </p>
                  <a
                    href="/assessment"
                    className="inline-block mt-4 bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white px-6 py-3 rounded-2xl font-semibold hover:from-[#1E8169] hover:to-[#8AB05E] transition-all duration-200"
                  >
                    Start Assessment
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
