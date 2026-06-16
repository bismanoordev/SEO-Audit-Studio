'use client';

import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface VitalMetric {
  label: string;
  value: string;
  unit: string;
  status: 'good' | 'needs-improvement' | 'poor';
  description: string;
}

interface CoreWebVitalsProps {
  vitals: VitalMetric[];
}

export function CoreWebVitals({ vitals }: CoreWebVitalsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'from-green-500/20 to-green-600/10 border-green-500/30';
      case 'needs-improvement':
        return 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30';
      case 'poor':
        return 'from-red-500/20 to-red-600/10 border-red-500/30';
      default:
        return 'from-gray-500/20 to-gray-600/10 border-gray-500/30';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'needs-improvement':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'poor':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <TrendingDown className="w-4 h-4" />;
      case 'poor':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Core Web Vitals
        </h2>
        <p className="text-gray-400 text-sm mt-1">Essential metrics for user experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vitals.map((vital, index) => (
          <motion.div
            key={vital.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * (index + 1), duration: 0.5 }}
            className={`p-6 rounded-xl border gradient-to-br ${getStatusColor(vital.status)} backdrop-blur-sm hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-300 text-sm font-medium">{vital.label}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-bold text-white">{vital.value}</span>
                  <span className="text-sm text-gray-400">{vital.unit}</span>
                </div>
              </div>

              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: vital.status === 'poor' ? [0, -10, 10, 0] : 0 }}
                transition={{ repeat: vital.status === 'poor' ? Infinity : 0, duration: 0.8 }}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border ${getStatusBadgeColor(vital.status)}`}
                >
                  {getStatusIcon(vital.status)}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + 0.1 * index }}
            >
              <p className="text-xs text-gray-400">{vital.description}</p>

              <div className="mt-4 w-full bg-gray-700/30 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width:
                      vital.status === 'good'
                        ? '85%'
                        : vital.status === 'needs-improvement'
                          ? '50%'
                          : '25%',
                  }}
                  transition={{ delay: 0.4 + 0.1 * index, duration: 1.5, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${
                    vital.status === 'good'
                      ? 'from-green-500 to-emerald-500'
                      : vital.status === 'needs-improvement'
                        ? 'from-yellow-500 to-orange-500'
                        : 'from-red-500 to-pink-500'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-white uppercase tracking-wider">
                  {vital.status === 'good'
                    ? '✓ Good'
                    : vital.status === 'needs-improvement'
                      ? '⚠ Needs Improvement'
                      : '✗ Poor'}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
