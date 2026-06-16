'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Loader } from 'lucide-react';

interface AuditStep {
  name: string;
  status: 'pending' | 'loading' | 'completed';
}

interface AuditProcessProps {
  steps: AuditStep[];
}

export function AuditProcess({ steps }: AuditProcessProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <div className="space-y-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              {step.status === 'completed' && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <CheckCircle2 className="w-full h-full text-green-400" />
                </motion.div>
              )}

              {step.status === 'loading' && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <Loader className="w-full h-full text-indigo-400" />
                </motion.div>
              )}

              {step.status === 'pending' && (
                <div className="w-full h-full rounded-full border-2 border-gray-600 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-gray-600" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <motion.p
                initial={{ opacity: 0.5 }}
                animate={{
                  opacity:
                    step.status === 'loading' ? [0.5, 1, 0.5] : step.status === 'completed' ? 1 : 0.5,
                }}
                transition={{
                  duration: 1.5,
                  repeat: step.status === 'loading' ? Infinity : 0,
                }}
                className={`font-medium ${
                  step.status === 'completed'
                    ? 'text-green-400'
                    : step.status === 'loading'
                      ? 'text-indigo-400'
                      : 'text-gray-400'
                }`}
              >
                {step.name}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
