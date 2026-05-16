import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

import UserNotRegisteredError from "@/components/UserNotRegisteredError";

import Home from "./pages/Home";
import GalleryPage from "./pages/GalleryPage";
import AboutPage from "./pages/AboutPage";
import MembershipPage from "./pages/MembershipPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import ContactPage from "./pages/ContactPage";
import DFaqPage from "./pages/DFaqPage";

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

const AuthenticatedApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/galeria" element={<GalleryPage />} />
      <Route path="/o-nas" element={<AboutPage />} />
      <Route path="/clenstvo" element={<MembershipPage />} />
      <Route path="/treningy" element={<WorkoutsPage />} />
      <Route path="/kontakt" element={<ContactPage />} />
      <Route path="/faq" element={<DFaqPage />} />
    </Routes>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <ScrollToTop />
        <AuthenticatedApp />
      </Router>

      <Toaster />
    </QueryClientProvider>
  );
}

export default App;