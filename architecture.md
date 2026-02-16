# DevPulse - Architecture Document

## Overview
Dashboard premium de métricas para desenvolvedores com design glassmorphism,
animações fluidas e integração GitHub.

## Tech Stack
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS
- Animações: Framer Motion + Recharts
- Backend: Node.js + Express + Prisma
- Database: PostgreSQL + Redis
- Integrações: GitHub API v3

## Database Schema (Prisma)

```prisma
model User {
  id        String   @id @default(uuid())
  githubId  String   @unique
  email     String   @unique
  name      String
  avatar    String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  repos     Repository[]
  metrics   Metric[]
  activities Activity[]
  achievements UserAchievement[]
}

model Repository {
  id          String   @id @default(uuid())
  githubId    Int      @unique
  name        String
  fullName    String
  description String?
  isPrivate   Boolean
  stars       Int
  forks       Int
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  createdAt   DateTime @default(now())
}

model Metric {
  id           String   @id @default(uuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id])
  date         DateTime
  commits      Int
  prs          Int
  reviews      Int
  issuesClosed Int
  score        Int
}

model Activity {
  id          String   @id @default(uuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  date        DateTime
  count       Int
  type        String   // commit, pr, review, issue
}

model Achievement {
  id          String   @id @default(uuid())
  name        String
  description String
  icon        String
  color       String
  requirement String
}

model UserAchievement {
  id            String      @id @default(uuid())
  userId        String
  achievementId String
  achievedAt    DateTime    @default(now())
  user          User        @relation(fields: [userId], references: [id])
  achievement   Achievement @relation(fields: [achievementId], references: [id])
  
  @@unique([userId, achievementId])
}
```

## API Endpoints

### Auth
- POST /api/auth/github - OAuth GitHub
- GET /api/auth/me - Dados do usuário logado
- POST /api/auth/logout

### Dashboard
- GET /api/dashboard - Métricas agregadas (streak, score, repos)
- GET /api/dashboard/heatmap - Dados para heatmap de commits
- GET /api/dashboard/chart - Dados para gráficos (7, 30, 90 dias)

### Repositories
- GET /api/repos - Lista repositórios
- POST /api/repos/sync - Sincroniza com GitHub

### Achievements
- GET /api/achievements - Lista conquistas
- GET /api/achievements/my - Conquistas do usuário

## Frontend Structure

```
/src
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx      (glassmorphism + animações)
│   │   ├── Header.tsx       (user menu, notifications)
│   │   └── Layout.tsx
│   ├── dashboard/
│   │   ├── HeroSection.tsx  (score + streak)
│   │   ├── Heatmap.tsx      (GitHub-style contribution graph)
│   │   ├── ActivityChart.tsx (Recharts animated)
│   │   ├── RepoList.tsx     (cards animados)
│   │   └── AchievementCard.tsx (badges com animações)
│   └── ui/
│       ├── AnimatedCard.tsx
│       ├── GlowButton.tsx
│       └── ShimmerText.tsx
├── pages/
│   ├── Dashboard.tsx
│   ├── Login.tsx            (gradiente animado de fundo)
│   └── Profile.tsx
├── hooks/
│   └── useAnimatedNumber.ts
├── utils/
│   └── animations.ts        (variants Framer Motion)
└── styles/
    └── globals.css          (custom scroll, glassmorphism)
```

## Key Features

### 1. Glassmorphism Design
- Backdrop blur de 20px
- Bordas semi-transparentes
- Gradientes dinâmicos no fundo

### 2. Animações Premium
- Stagger em listas
- Hover com glow + scale
- Page transitions suaves
- Number counters animados
- Scroll reveal

### 3. Heatmap Interativo
- Grid 52x7 (GitHub style)
- Tooltip com detalhes
- Cores dinâmicas por intensidade

### 4. Gamificação
- Streak diário
- Conquistas desbloqueáveis
- Score calculado por atividade

