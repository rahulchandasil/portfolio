import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import { MainLayout } from "@/layouts/MainLayout";

// Route-level code splitting: each page ships its own chunk, keeping the
// initial bundle lean as more pages are added alongside Home.
const Home = lazy(() => import("@/pages/Home").then((m) => ({ default: m.Home })));

/** Minimal, on-brand fallback shown while a page chunk loads. */
function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <motion.div 
        className="flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <motion.span 
          className="font-display text-4xl font-black text-primary tracking-tighter relative"
        >
          RS
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10"
            initial={{ x: "0%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
          />
        </motion.span>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
