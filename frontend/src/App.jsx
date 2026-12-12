import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { DimensionProvider } from "./context/DimensionContext";
import MainLayout from "./layouts/MainLayout";

// ── Lazy-loaded pages ────────────────────────────────────────────────────────
const HomePage = lazy(() => import("./pages/Home"));
const AboutPage = lazy(() => import("./pages/About"));
const TechnicalPage = lazy(() => import("./pages/Technical"));
const NonTechnicalPage = lazy(() => import("./pages/NonTechnical"));
const EventDetailsPage = lazy(() => import("./pages/EventDetails"));
const SchedulePage = lazy(() => import("./pages/Schedule"));
const ContactPage = lazy(() => import("./pages/Contact"));
const LoginPage = lazy(() => import("./pages/Login"));
const SignupPage = lazy(() => import("./pages/Signup"));
const CompleteProfilePage = lazy(() => import("./pages/CompleteProfile"));
const RegistrationPage = lazy(() => import("./pages/Registration"));
const MyRegistrationsPage = lazy(() => import("./pages/MyRegistrations"));
const NotFoundPage = lazy(() => import("./pages/NotFound"));

// ── Page loading fallback ────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="w-8 h-8 border-2 border-electric-blue/30 border-t-electric-blue rounded-full animate-spin" />
        <p className="text-ice/30 text-xs font-body tracking-widest uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <DimensionProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<MainLayout />}>
                  {/* ── Public routes ────────────────────── */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />

                  {/* Technical Universe */}
                  <Route path="/technical" element={<TechnicalPage />} />
                  <Route
                    path="/technical/events/:eventId"
                    element={<EventDetailsPage universe="technical" />}
                  />

                  {/* Non-Technical Universe */}
                  <Route path="/non-technical" element={<NonTechnicalPage />} />
                  <Route
                    path="/non-technical/events/:eventId"
                    element={<EventDetailsPage universe="non-technical" />}
                  />
                  <Route
                    path="/fun/events/:eventId"
                    element={<EventDetailsPage universe="fun" />}
                  />

                  {/* Supporting pages */}
                  <Route path="/schedule" element={<SchedulePage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Auth & registration */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  <Route
                    path="/complete-profile"
                    element={<CompleteProfilePage />}
                  />
                  <Route path="/register" element={<RegistrationPage />} />
                  <Route
                    path="/register/:universe"
                    element={<RegistrationPage />}
                  />
                  <Route
                    path="/my-registrations"
                    element={<MyRegistrationsPage />}
                  />

                  {/* Fallback */}
                  <Route path="/404" element={<NotFoundPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </DimensionProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
