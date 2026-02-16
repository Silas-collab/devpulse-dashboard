import { motion } from 'framer-motion'
import { Github, Sparkles, Zap, BarChart3 } from 'lucide-react'
import { Link } from 'react-router-dom'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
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

const features = [
  { icon: BarChart3, text: "Métricas detalhadas" },
  { icon: Zap, text: "Dados em tempo real" },
  { icon: Sparkles, text: "Gamificação" }
]

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background elements */}
      <motion.div
        className="absolute top-10 left-10 w-64 h-64 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent 70%)' 
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-96 h-96 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15), transparent 70%)' 
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.2))',
              border: '1px solid rgba(139, 92, 246, 0.3)'
            }}
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Zap className="w-10 h-10 text-violet-400" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">DevPulse</span>
          </h1>
          <p className="text-slate-400">Dashboard premium para desenvolvedores</p>
        </motion.div>

        {/* Login Card */}
        <motion.div
          variants={itemVariants}
          className="glass-card p-8"
        >
          <motion.h2 
            className="text-2xl font-semibold text-center mb-6"
            variants={itemVariants}
          >
            Conecte sua conta
          </motion.h2>

          {/* GitHub Button */}
          <Link to="/dashboard">
            <motion.button
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold text-white relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)'
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <Github className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Entrar com GitHub</span>
            </motion.button>
          </Link>

          <motion.p 
            variants={itemVariants}
            className="text-center text-slate-500 text-sm mt-6"
          >
            Ao continuar, você concorda com nossos termos de serviço.
          </motion.p>
        </motion.div>

        {/* Features */}
        <motion.div 
          variants={containerVariants}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.text}
              variants={itemVariants}
              className="text-center"
              whileHover={{ y: -4 }}
            >
              <motion.div
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-2"
                style={{
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.2)'
                }}
                whileHover={{ 
                  scale: 1.1,
                  background: 'rgba(139, 92, 246, 0.2)'
                }}
              >
                <feature.icon className="w-5 h-5 text-violet-400" />
              </motion.div>
              <p className="text-slate-400 text-xs">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
