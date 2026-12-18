import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { RouteLoader } from '@/components/common/RouteLoader';
import { CustomCursor } from '@/components/common/CustomCursor';
import { GlobalControls } from '@/components/common/GlobalControls';
import { GitHistoryModal } from '@/components/modals/GitHistoryModal';
import { TimeCapsuleModal } from '@/components/modals/TimeCapsuleModal';
import { EndCreditsModal } from '@/components/modals/EndCreditsModal';
import { EasterEggModal } from '@/components/modals/EasterEggModal';
import { ExperienceProvider } from '@/context/ExperienceContext';

// Route-based code splitting for fast initial load
const BootSequence = lazy(() => import('@/pages/BootSequence'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Season1Page = lazy(() => import('@/pages/Season1Page'));
const Season2Page = lazy(() => import('@/pages/Season2Page'));
const Season3Page = lazy(() => import('@/pages/Season3Page'));
const FinalDeployment = lazy(() => import('@/pages/FinalDeployment'));

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoader />} key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<BootSequence />} />
          <Route path="/seasons" element={<Dashboard />} />
          <Route path="/season/2025" element={<Season1Page />} />
          <Route path="/season/2026" element={<Season2Page />} />
          <Route path="/season/2027" element={<Season3Page />} />
          <Route path="/finale" element={<FinalDeployment />} />
          <Route path="*" element={<Navigate to="/seasons" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

const App: React.FC = () => (
  <ErrorBoundary>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ExperienceProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-amber-200 focus:border focus:border-amber-300"
          >
            Skip to main content
          </a>
          <div id="main-content" className="min-h-[100svh] w-full">
            <AnimatedRoutes />
          </div>
          <GlobalControls />
          <CustomCursor />
          <GitHistoryModal />
          <TimeCapsuleModal />
          <EndCreditsModal />
          <EasterEggModal />
        </ExperienceProvider>
      </BrowserRouter>
    </MotionConfig>
  </ErrorBoundary>
);

export default App;
