'use client';

import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface IssueItem {
  title: string;
  description: string;
  severity: 'error' | 'warning' | 'info' | 'success';
  suggestion: string;
}

interface TechnicalSeoReportProps {
  issues: IssueItem[];
}

export function TechnicalSeoReport({ issues }: TechnicalSeoReportProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'success':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'info':
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error':
        return 'from-red-500/20 to-red-600/10 border-red-500/30 text-red-400';
      case 'warning':
        return 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-400';
      case 'success':
        return 'from-green-500/20 to-green-600/10 border-green-500/30 text-green-400';
      case 'info':
      default:
        return 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400';
    }
  };

  const successCount = issues.filter((i) => i.severity === 'success').length;
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const infoCount = issues.filter((i) => i.severity === 'info').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Technical SEO Audit
        </h2>
        <p className="text-gray-400 text-sm mt-1">Detailed analysis of technical SEO factors</p>
      </div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
          <p className="text-green-400 text-2xl font-bold">{successCount}</p>
          <p className="text-green-400/70 text-xs mt-1">Passed</p>
        </div>
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-red-400 text-2xl font-bold">{errorCount}</p>
          <p className="text-red-400/70 text-xs mt-1">Errors</p>
        </div>
        <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
          <p className="text-yellow-400 text-2xl font-bold">{warningCount}</p>
          <p className="text-yellow-400/70 text-xs mt-1">Warnings</p>
        </div>
        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <p className="text-blue-400 text-2xl font-bold">{infoCount}</p>
          <p className="text-blue-400/70 text-xs mt-1">Info</p>
        </div>
      </motion.div>

      {/* Issues list */}
      <motion.div className="space-y-4">
        {issues.map((issue, index) => (
          <motion.div
            key={issue.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * (index + 1), duration: 0.4 }}
            className={`p-5 rounded-xl border bg-gradient-to-r ${getSeverityColor(issue.severity)} backdrop-blur-sm hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">{getSeverityIcon(issue.severity)}</div>

              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">{issue.title}</h3>
                <p className="text-sm text-gray-300 mb-3">{issue.description}</p>

                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  whileHover={{ opacity: 1, height: 'auto' }}
                  className="bg-black/40 rounded-lg p-3 overflow-hidden"
                >
                  <p className="text-xs text-gray-300">
                    <span className="font-semibold text-indigo-300">Suggestion: </span>
                    {issue.suggestion}
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    issue.severity === 'success'
                      ? 'bg-green-500/20'
                      : issue.severity === 'error'
                        ? 'bg-red-500/20'
                        : issue.severity === 'warning'
                          ? 'bg-yellow-500/20'
                          : 'bg-blue-500/20'
                  }`}
                >
                  {getSeverityIcon(issue.severity)}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
