'use client';

import { motion } from 'framer-motion';
import { AnimatedCounter } from './animated-counter';

interface SeoScoreDisplayProps {
  score: number;
  loading?: boolean;
}

export function SeoScoreDisplay({ score, loading = false }: SeoScoreDisplayProps) {
  const getScoreColor = (s: number) => {
    if (s >= 90) return 'from-green-400 to-emerald-500';
    if (s >= 75) return 'from-blue-400 to-cyan-500';
    if (s >= 50) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  const getScoreLabel = (s: number) => {
    if (s >= 90) return 'Excellent';
    if (s >= 75) return 'Good';
    if (s >= 50) return 'Fair';
    return 'Poor';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="flex flex-col items-center justify-center"
    >
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="rgba(45, 54, 85, 0.5)"
            strokeWidth="8"
          />

          {/* Animated score circle */}
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={`url(#gradient${score})`}
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ strokeDashoffset: 339.29 }}
            animate={{
              strokeDashoffset: 339.29 - (score / 100) * 339.29,
            }}
            transition={{ duration: 2, ease: 'easeOut' }}
            strokeDasharray="339.29"
          />

          <defs>
            <linearGradient id={`gradient${score}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor={score >= 90 ? '#4ade80' : score >= 75 ? '#22d3ee' : score >= 50 ? '#facc15' : '#f87171'}
              />
              <stop
                offset="100%"
                stopColor={score >= 90 ? '#10b981' : score >= 75 ? '#0891b2' : score >= 50 ? '#f59e0b' : '#ec4899'}
              />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              <AnimatedCounter from={0} to={score} duration={2} />
            </div>
            <p className="text-sm text-gray-400 mt-2">SEO Score</p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 text-center"
      >
        <p className={`text-2xl font-bold bg-gradient-to-r ${getScoreColor(score)} bg-clip-text text-transparent`}>
          {getScoreLabel(score)}
        </p>
      </motion.div>
    </motion.div>
  );
}
