# DevPulse - Design System

## 1. Identidade Visual

### Paleta de Cores (Dark Premium)

```css
/* Backgrounds */
--bg-primary: #0B0F19;        /* Fundo principal - azul muito escuro */
--bg-secondary: #151B2B;      /* Cards e surfaces */
--bg-tertiary: #1E2538;       /* Hover states */

/* Primária - Gradientes Dinâmicos */
--accent-purple: #8B5CF6;     /* Violet vibrante */
--accent-blue: #3B82F6;       /* Azul elétrico */
--accent-cyan: #06B6D4;       /* Ciano neon */
--gradient-primary: linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #06B6D4 100%);
--gradient-glow: radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15), transparent 70%);

/* Semânticos */
--success: #10B981;           /* Verde esmeralda */
--warning: #F59E0B;           /* Âmbar */
--error: #EF4444;             /* Vermelho */
--info: #06B6D4;              /* Ciano */

/* Texto */
--text-primary: #F8FAFC;      /* Quase branco */
--text-secondary: #94A3B8;    /* Cinza claro */
--text-muted: #64748B;        /* Cinza médio */

/* Efeitos */
--glass-bg: rgba(21, 27, 43, 0.7);
--glass-border: rgba(139, 92, 246, 0.2);
--glow-purple: 0 0 40px rgba(139, 92, 246, 0.3);
--glow-blue: 0 0 40px rgba(59, 130, 246, 0.3);
```

### Tipografia

```css
/* Fontes */
--font-heading: 'Inter', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Escala */
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px - Hero */
--text-5xl: 3rem;       /* 48px - Display */

/* Pesos */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Altura de linha */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
```

### Efeitos Visuais Premium

```css
/* Glassmorphism Card */
.glass-card {
  background: rgba(21, 27, 43, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.15);
  border-radius: 16px;
}

/* Glow Effect */
.glow-purple {
  box-shadow: 0 0 60px rgba(139, 92, 246, 0.25),
              0 0 100px rgba(59, 130, 246, 0.15);
}

/* Gradient Text */
.gradient-text {
  background: linear-gradient(135deg, #8B5CF6, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Animated Gradient Background */
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.animated-gradient {
  background: linear-gradient(-45deg, #0B0F19, #1E1B4B, #312E81, #0B0F19);
  background-size: 400% 400%;
  animation: gradient-shift 15s ease infinite;
}
```

## 2. Componentes de UI

### Botões

```tsx
// Primary Button com Glow
<motion.button
  className="relative px-6 py-3 rounded-xl font-semibold text-white
             bg-gradient-to-r from-violet-500 to-cyan-500
             overflow-hidden"
  whileHover={{ 
    scale: 1.02,
    boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)"
  }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  <span className="relative z-10">Conectar GitHub</span>
  <motion.div
    className="absolute inset-0 bg-white/20"
    initial={{ x: "-100%" }}
    whileHover={{ x: "100%" }}
    transition={{ duration: 0.5 }}
  />
</motion.button>

// Secondary Button (Glass)
<motion.button
  className="px-6 py-3 rounded-xl font-medium text-slate-300
             bg-slate-800/50 border border-slate-700
             backdrop-blur-sm"
  whileHover={{ 
    borderColor: "rgba(139, 92, 246, 0.5)",
    backgroundColor: "rgba(139, 92, 246, 0.1)"
  }}
  whileTap={{ scale: 0.98 }}
>
  Ver Detalhes
</motion.button>
```

### Cards

```tsx
// Metric Card com Glassmorphism
<motion.div
  className="relative p-6 rounded-2xl overflow-hidden
             bg-slate-800/40 backdrop-blur-xl
             border border-slate-700/50"
  whileHover={{ 
    y: -4,
    transition: { duration: 0.2 }
  }}
>
  {/* Glow no hover */}
  <motion.div
    className="absolute inset-0 opacity-0"
    whileHover={{ opacity: 1 }}
    style={{
      background: "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(139,92,246,0.15), transparent 40%)"
    }}
  />
  
  <div className="relative z-10">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-lg bg-violet-500/20">
        <GitCommit className="w-5 h-5 text-violet-400" />
      </div>
      <span className="text-slate-400 text-sm">Total Commits</span>
    </div>
    <AnimatedNumber value={1234} className="text-3xl font-bold text-white" />
    <div className="mt-2 text-emerald-400 text-sm flex items-center gap-1">
      <TrendingUp className="w-4 h-4" />
      <span>+12% esta semana</span>
    </div>
  </div>
</motion.div>
```

### Heatmap Cell

```tsx
// Célula do heatmap de contribuições
<motion.div
  className={`w-3 h-3 rounded-sm ${getColor(intensity)}`}
  whileHover={{ scale: 1.5, zIndex: 10 }}
  transition={{ duration: 0.15 }}
  title={`${count} commits em ${date}`}
/>

// Cores por intensidade
const heatmapColors = {
  0: 'bg-slate-800',
  1: 'bg-violet-900',
  2: 'bg-violet-700',
  3: 'bg-violet-500',
  4: 'bg-violet-400',
  5: 'bg-violet-300'
};
```

## 3. ANIMAÇÕES (NUNCA PODE FALTAR!)

### 3.1 Micro-interações

```tsx
// Hover Scale + Glow
const hoverScale = {
  scale: 1.02,
  transition: { type: "spring", stiffness: 400, damping: 17 }
};

const tapScale = {
  scale: 0.98
};

// Focus Ring
const focusRing = "focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:ring-offset-2 focus:ring-offset-slate-900";

// Loading Spinner
<motion.div
  className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full"
  animate={{ rotate: 360 }}
  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
/>
```

### 3.2 Entrada de Elementos (Stagger)

```tsx
// Container com stagger
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

// Item individual
const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.95 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

// Uso
<motion.div 
  variants={containerVariants}
  initial="hidden"
  animate="visible"
  className="grid grid-cols-3 gap-4"
>
  {metrics.map((metric, i) => (
    <motion.div key={i} variants={itemVariants}>
      <MetricCard {...metric} />
    </motion.div>
  ))}
</motion.div>
```

### 3.3 Page Transitions

```tsx
// AnimatePresence para rotas
<AnimatePresence mode="wait">
  <motion.div
    key={location.pathname}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
</AnimatePresence>

// Fade in para seções
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};
```

### 3.4 Loading States

```tsx
// Skeleton com shimmer
const SkeletonCard = () => (
  <div className="p-6 rounded-2xl bg-slate-800/30 animate-pulse">
    <div className="h-4 bg-slate-700 rounded w-1/3 mb-4"></div>
    <div className="h-8 bg-slate-700 rounded w-1/2 mb-2"></div>
    <div className="h-4 bg-slate-700 rounded w-2/3"></div>
  </div>
);

// Ou com Framer Motion shimmer
<motion.div
  className="h-4 rounded bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"
  animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
  style={{ backgroundSize: "200% 100%" }}
/>
```

### 3.5 Scroll Reveal

```tsx
import { useInView } from 'framer-motion';

const ScrollReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
};
```

### 3.6 Number Counter Animation

```tsx
import { useMotionValue, useTransform, animate } from 'framer-motion';

const AnimatedNumber = ({ value, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  
  useEffect(() => {
    const animation = animate(count, value, { 
      duration,
      ease: "easeOut"
    });
    return animation.stop;
  }, [value]);
  
  return <motion.span>{rounded}</motion.span>;
};

// Uso: <AnimatedNumber value={1500} /> // Conta 0 → 1500
```

### 3.7 Achievement Unlock

```tsx
// Animação de conquista desbloqueada
const achievementVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: { 
    scale: 1, 
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15
    }
  }
};

// Confetti effect (simplificado)
<motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
>
  <Trophy className="w-16 h-16 text-amber-400" />
  <motion.div
    animate={{ 
      y: [0, -20, 0],
      opacity: [1, 0, 0]
    }}
    transition={{ duration: 1, delay: 0.5 }}
  >
    🎉
  </motion.div>
</motion.div>
```

## 4. Layout

### Grid System
- Container max-width: 1400px
- Grid: 12 colunas
- Gap: 24px (1.5rem)
- Padding: 24px em mobile, 32px em desktop

### Breakpoints
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## 5. Instalação Obrigatória

```bash
npm install framer-motion lucide-react recharts
```

## 6. Checklist de Animações

Para cada página/componente:

- [x] Entrada: fade + slide up com stagger
- [x] Hover: scale 1.02 + glow shadow
- [x] Active: scale 0.98
- [x] Focus: ring visível violet
- [x] Loading: skeleton shimmer
- [x] Page transition: slide suave
- [x] Scroll reveal: elementos aparecem ao scrollar
- [x] Numbers: counter animation em métricas
- [x] Cards: glassmorphism + glow no hover
- [x] Heatmap: células com tooltip e scale
