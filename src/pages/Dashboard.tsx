import { motion } from 'framer-motion'
import { GitCommit, GitPullRequest, MessageSquare, Trophy, TrendingUp, Star } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
}

// Animated number component
const AnimatedNumber = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {value.toLocaleString()}
    </motion.span>
  )
}

// Glass card component
const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    className={`glass-card p-6 ${className}`}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
  >
    {children}
  </motion.div>
)

// Heatmap cell
const HeatmapCell = ({ intensity }: { intensity: number }) => {
  const colors = [
    'bg-slate-800',
    'bg-violet-900',
    'bg-violet-700',
    'bg-violet-500',
    'bg-violet-400'
  ]
  
  return (
    <motion.div
      className={`w-3 h-3 rounded-sm ${colors[intensity] || colors[0]}`}
      whileHover={{ scale: 1.5, zIndex: 10 }}
      transition={{ duration: 0.15 }}
    />
  )
}

export default function Dashboard() {
  const metrics = [
    { icon: GitCommit, label: 'Total Commits', value: 1234, change: '+12%', color: 'violet' },
    { icon: GitPullRequest, label: 'Pull Requests', value: 89, change: '+5%', color: 'blue' },
    { icon: MessageSquare, label: 'Code Reviews', value: 156, change: '+23%', color: 'cyan' },
    { icon: Trophy, label: 'Achievements', value: 12, change: '+2', color: 'amber' }
  ]

  return (
    <div className="min-h-screen p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Dashboard <span className="gradient-text">DevPulse</span>
          </h1>
          <p className="text-slate-400">Acompanhe suas métricas de produtividade</p>
        </motion.div>

        {/* Hero Stats */}
        <motion.div variants={itemVariants} className="glass-card p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-1">Score Total</p>
              <h2 className="text-5xl font-bold gradient-text mb-2">
                <AnimatedNumber value={8547} />
              </h2>
              <div className="flex items-center gap-2 text-emerald-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">+18% este mês</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm mb-1">Streak Atual</p>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-bold">14</span>
                <span className="text-slate-400">dias</span>
                <Star className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-4 gap-6 mb-8"
        >
          {metrics.map((metric, i) => (
            <motion.div key={metric.label} variants={itemVariants}>
              <GlassCard>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-${metric.color}-500/20`}>
                    <metric.icon className={`w-5 h-5 text-${metric.color}-400`} />
                  </div>
                  <span className="text-slate-400 text-sm">{metric.label}</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  <AnimatedNumber value={metric.value} />
                </div>
                <div className="text-emerald-400 text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{metric.change}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Heatmap */}
        <motion.div variants={itemVariants}>
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Atividade dos Últimos 30 Dias</h3>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: 30 }, (_, i) => (
                <HeatmapCell key={i} intensity={Math.floor(Math.random() * 5)} />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </div>
  )
}
