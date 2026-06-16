"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Smartphone, Monitor } from "lucide-react";

type AuditStep = {
  name: string;
  status: "pending" | "loading" | "completed";
};

type AuditResult = {
  score: number;
  issues: Array<{
    title: string;
    description: string;
    severity: "error" | "warning" | "success" | "info";
    suggestion: string;
  }>;
};

export default function Page() {
  const [url, setUrl] = useState("");
  const [auditStarted, setAuditStarted] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<"mobile" | "desktop">("mobile");
  const [errorMessage, setErrorMessage] = useState("");
  const [auditCache, setAuditCache] = useState<
    Record<string, { mobile: AuditResult; desktop: AuditResult }>
  >({});

  const [mobileResult, setMobileResult] = useState<AuditResult | null>(null);
  const [desktopResult, setDesktopResult] = useState<AuditResult | null>(null);

  const [mobileSteps, setMobileSteps] = useState<AuditStep[]>([
    { name: "Analyzing Mobile Responsiveness", status: "pending" },
    { name: "Testing Font Sizes & Readability", status: "pending" },
    { name: "Checking Tap Targets & Buttons", status: "pending" },
    { name: "Evaluating Mobile Core Web Vitals", status: "pending" },
    { name: "Optimizing Images for Mobile", status: "pending" },
    { name: "Checking Mobile Performance", status: "pending" },
  ]);

  const [desktopSteps, setDesktopSteps] = useState<AuditStep[]>([
    { name: "Analyzing Desktop Performance", status: "pending" },
    { name: "Validating Meta Tags & Titles", status: "pending" },
    { name: "Checking Meta Descriptions", status: "pending" },
    { name: "Verifying Heading Structure", status: "pending" },
    { name: "Validating Image Alt Text", status: "pending" },
    { name: "Checking Schema Markup", status: "pending" },
  ]);

  const isValidUrl = (urlString: string) => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const generateMobileAudit = (): AuditResult => {
    return {
      score: Math.floor(Math.random() * 35) + 60,
      issues: [
        {
          title: "Images Not Optimized",
          description:
            "Some images are larger than necessary for mobile screens",
          severity: "warning",
          suggestion: "Use responsive images and compress for mobile devices",
        },
        {
          title: "Buttons Too Small",
          description: "Some tap targets are below the recommended 48x48px",
          severity: "warning",
          suggestion: "Increase button sizes to meet accessibility standards",
        },
        {
          title: "Fast Mobile Load",
          description: "Page loads quickly on mobile connections",
          severity: "success",
          suggestion: "Maintain current optimization practices",
        },
        {
          title: "Font Size Compliant",
          description: "Text is readable on all mobile devices",
          severity: "success",
          suggestion: "Continue using responsive typography",
        },
      ],
    };
  };

  const generateDesktopAudit = (): AuditResult => {
    return {
      score: Math.floor(Math.random() * 35) + 70,
      issues: [
        {
          title: "Meta Description Missing",
          description: "Some pages are missing SEO meta descriptions",
          severity: "error",
          suggestion: "Add unique meta descriptions to all important pages",
        },
        {
          title: "Large JavaScript Bundle",
          description: "JavaScript file size is above optimal thresholds",
          severity: "warning",
          suggestion: "Code splitting and lazy loading can reduce bundle size",
        },
        {
          title: "Valid Schema Markup",
          description: "Structured data is properly implemented",
          severity: "success",
          suggestion: "Keep structured data updated and valid",
        },
        {
          title: "Proper Heading Hierarchy",
          description: "Heading structure follows best practices",
          severity: "success",
          suggestion: "Maintain proper heading hierarchy for accessibility",
        },
      ],
    };
  };

  const simulateAudit = async () => {
    setErrorMessage("");

    if (!url.trim()) {
      setErrorMessage("Please enter a website URL to audit");
      return;
    }

    if (!isValidUrl(url)) {
      setErrorMessage("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    setAuditStarted(true);
    setAuditComplete(false);

    const cacheKey = url.toLowerCase().trim();

    // Check if URL is already cached
    if (auditCache[cacheKey]) {
      const { mobile, desktop } = auditCache[cacheKey];
      setMobileResult(mobile);
      setDesktopResult(desktop);

      // Quick animation for cached results
      for (let i = 0; i < mobileSteps.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setMobileSteps((prev) => {
          const newSteps = [...prev];
          newSteps[i].status = "loading";
          return newSteps;
        });
        await new Promise((resolve) => setTimeout(resolve, 300));
        setMobileSteps((prev) => {
          const newSteps = [...prev];
          newSteps[i].status = "completed";
          return newSteps;
        });
      }

      for (let i = 0; i < desktopSteps.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setDesktopSteps((prev) => {
          const newSteps = [...prev];
          newSteps[i].status = "loading";
          return newSteps;
        });
        await new Promise((resolve) => setTimeout(resolve, 300));
        setDesktopSteps((prev) => {
          const newSteps = [...prev];
          newSteps[i].status = "completed";
          return newSteps;
        });
      }

      setAuditComplete(true);
      return;
    }

    // Mobile Audit Animation
    for (let i = 0; i < mobileSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setMobileSteps((prev) => {
        const newSteps = [...prev];
        newSteps[i].status = "loading";
        return newSteps;
      });
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setMobileSteps((prev) => {
        const newSteps = [...prev];
        newSteps[i].status = "completed";
        return newSteps;
      });
    }

    // Desktop Audit Animation
    for (let i = 0; i < desktopSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setDesktopSteps((prev) => {
        const newSteps = [...prev];
        newSteps[i].status = "loading";
        return newSteps;
      });
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setDesktopSteps((prev) => {
        const newSteps = [...prev];
        newSteps[i].status = "completed";
        return newSteps;
      });
    }

    // Generate results
    const mobileAudit = generateMobileAudit();
    const desktopAudit = generateDesktopAudit();

    setMobileResult(mobileAudit);
    setDesktopResult(desktopAudit);

    // Cache results
    setAuditCache((prev) => ({
      ...prev,
      [cacheKey]: { mobile: mobileAudit, desktop: desktopAudit },
    }));

    setAuditComplete(true);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "error":
        return "border-red-500/50 bg-red-500/10";
      case "warning":
        return "border-yellow-500/50 bg-yellow-500/10";
      case "success":
        return "border-green-500/50 bg-green-500/10";
      default:
        return "border-blue-500/50 bg-blue-500/10";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "error":
        return "✕";
      case "warning":
        return "⚠";
      case "success":
        return "✓";
      default:
        return "ℹ";
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-cyan-400 animate-[spin_4s_linear_infinite]" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]">
              SEO Audit Studio
            </h1>
            <Sparkles className="w-8 h-8 text-cyan-400 animate-[spin_4s_linear_infinite]" />
          </div>
          <p className="text-gray-300 text-lg">
            Comprehensive Mobile & Desktop Analysis
          </p>
        </motion.div>

        {/* URL Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="glow-box p-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="https://yourwebsite.com"
                  disabled={auditStarted}
                  onKeyPress={(e) => e.key === "Enter" && simulateAudit()}
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-900/50 border border-cyan-600/30 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all disabled:opacity-50"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={simulateAudit}
                disabled={auditStarted || !url.trim()}
                className="px-8 py-3 rounded-lg font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {auditStarted ? "Auditing..." : "Start Audit"}
              </motion.button>
            </div>
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg"
                >
                  <p className="text-red-300 text-sm font-medium">
                    {errorMessage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Audit Process - Mobile and Desktop Side by Side */}
        {auditStarted && !auditComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
          >
            {/* Mobile Audit Process */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glow-box p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Smartphone className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl font-bold">Mobile Audit</h2>
              </div>
              <div className="space-y-4">
                {mobileSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="relative w-6 h-6">
                      {step.status === "pending" && (
                        <div className="w-full h-full rounded-full border-2 border-gray-600/50" />
                      )}
                      {step.status === "loading" && (
                        <div className="w-full h-full rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
                      )}
                      {step.status === "completed" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-full h-full rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center"
                        >
                          <span className="text-green-400">✓</span>
                        </motion.div>
                      )}
                    </div>
                    <span className="text-sm text-gray-300">{step.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Desktop Audit Process */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glow-box p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Monitor className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl font-bold">Desktop Audit</h2>
              </div>
              <div className="space-y-4">
                {desktopSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="relative w-6 h-6">
                      {step.status === "pending" && (
                        <div className="w-full h-full rounded-full border-2 border-gray-600/50" />
                      )}
                      {step.status === "loading" && (
                        <div className="w-full h-full rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
                      )}
                      {step.status === "completed" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-full h-full rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center"
                        >
                          <span className="text-green-400">✓</span>
                        </motion.div>
                      )}
                    </div>
                    <span className="text-sm text-gray-300">{step.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Results Section */}
        {auditComplete && mobileResult && desktopResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Tabs */}
            <div className="flex gap-4 border-b border-cyan-500/20">
              <motion.button
                onClick={() => setActiveTab("mobile")}
                className={`pb-4 px-6 font-semibold flex items-center gap-2 border-b-2 transition-colors ${
                  activeTab === "mobile"
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-gray-400 hover:text-cyan-300"
                }`}
              >
                <Smartphone className="w-5 h-5" />
                Mobile Audit ({mobileResult.score}/100)
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("desktop")}
                className={`pb-4 px-6 font-semibold flex items-center gap-2 border-b-2 transition-colors ${
                  activeTab === "desktop"
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-gray-400 hover:text-cyan-300"
                }`}
              >
                <Monitor className="w-5 h-5" />
                Desktop Audit ({desktopResult.score}/100)
              </motion.button>
            </div>

            {/* Score Display */}
            {activeTab === "mobile" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="glow-box p-12 text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-48 h-48 mx-auto mb-6 relative"
                  >
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 200 200"
                    >
                      <circle
                        cx="100"
                        cy="100"
                        r="95"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-gray-600/20"
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="95"
                        fill="none"
                        stroke="url(#scoreGradient)"
                        strokeWidth="8"
                        strokeDasharray={`${(mobileResult.score / 100) * 597} 597`}
                        initial={{ strokeDasharray: "0 597" }}
                        animate={{
                          strokeDasharray: `${(mobileResult.score / 100) * 597} 597`,
                        }}
                        transition={{ duration: 2 }}
                      />
                      <defs>
                        <linearGradient
                          id="scoreGradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#00a8e8" />
                          <stop offset="100%" stopColor="#00d4ff" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-5xl font-bold text-cyan-400"
                      >
                        {mobileResult.score}
                      </motion.span>
                      <span className="text-gray-400">/ 100</span>
                    </div>
                  </motion.div>
                  <p className="text-xl text-gray-300">Mobile SEO Score</p>
                </div>

                {/* Issues */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold mb-6">
                    Mobile Issues & Recommendations
                  </h3>
                  {mobileResult.issues.map((issue, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`glow-box p-6 border ${getSeverityColor(issue.severity)}`}
                    >
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 text-2xl">
                          {getSeverityIcon(issue.severity)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-2">
                            {issue.title}
                          </h4>
                          <p className="text-gray-300 text-sm mb-3">
                            {issue.description}
                          </p>
                          <p className="text-cyan-300 text-sm">
                            💡 {issue.suggestion}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "desktop" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="glow-box p-12 text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-48 h-48 mx-auto mb-6 relative"
                  >
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 200 200"
                    >
                      <circle
                        cx="100"
                        cy="100"
                        r="95"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-gray-600/20"
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="95"
                        fill="none"
                        stroke="url(#scoreGradient2)"
                        strokeWidth="8"
                        strokeDasharray={`${(desktopResult.score / 100) * 597} 597`}
                        initial={{ strokeDasharray: "0 597" }}
                        animate={{
                          strokeDasharray: `${(desktopResult.score / 100) * 597} 597`,
                        }}
                        transition={{ duration: 2 }}
                      />
                      <defs>
                        <linearGradient
                          id="scoreGradient2"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#0084b4" />
                          <stop offset="100%" stopColor="#00a8e8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-5xl font-bold text-cyan-400"
                      >
                        {desktopResult.score}
                      </motion.span>
                      <span className="text-gray-400">/ 100</span>
                    </div>
                  </motion.div>
                  <p className="text-xl text-gray-300">Desktop SEO Score</p>
                </div>

                {/* Issues */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold mb-6">
                    Desktop Issues & Recommendations
                  </h3>
                  {desktopResult.issues.map((issue, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`glow-box p-6 border ${getSeverityColor(issue.severity)}`}
                    >
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 text-2xl">
                          {getSeverityIcon(issue.severity)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-2">
                            {issue.title}
                          </h4>
                          <p className="text-gray-300 text-sm mb-3">
                            {issue.description}
                          </p>
                          <p className="text-cyan-300 text-sm">
                            💡 {issue.suggestion}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setAuditStarted(false);
                  setAuditComplete(false);
                  setUrl("");
                  setMobileResult(null);
                  setDesktopResult(null);
                  setMobileSteps(
                    mobileSteps.map((s) => ({
                      ...s,
                      status: "pending",
                    })),
                  );
                  setDesktopSteps(
                    desktopSteps.map((s) => ({
                      ...s,
                      status: "pending",
                    })),
                  );
                }}
                className="px-8 py-3 rounded-lg font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Run Another Audit
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
