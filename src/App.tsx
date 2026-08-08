import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

// Corporate Public Site Layout Parts
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/home/Home";
import WhoWeAre from "./pages/about-us/WhoWeAre";
import WhatWeDo from "./pages/what-we-do/WhatWeDo";
import OurCompanies from "./pages/our-companies/OurCompanies";
import Industries from "./pages/industries/Industries";
import GlobalPresence from "./pages/global-presence/GlobalPresence";
import Investors from "./pages/investors/Investors";
import Insights from "./pages/what-we-think/Insights";
import Careers from "./pages/career/Careers";
import Sustainability from "./pages/sustainability/Sustainability";
import Contact from "./pages/contact/Contact";

// Enterprise Administrative Panel Pages & Layouts
import Login from "./pages/admin/Login";
import AdminLayout from "./components/admin/layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard/Dashboard";
import ContactPage from "./pages/admin/Contact/Contact";
import BlogsPage from "./pages/admin/Blogs/Blogs";
import CreateBlogPage from "./pages/admin/Blogs/CreateBlog";
import CareersPage from "./pages/admin/Careers/Careers";
import CreateJobPage from "./pages/admin/Careers/CreateJob";
import NotificationsPage from "./pages/admin/Notifications";
import LeadershipPage from "./pages/leadership";
import CareerManager from "./components/admin/careers/Careermanager";

// -----------------------------------------------------------------------------
// Public Corporate Website Container Switcher
// -----------------------------------------------------------------------------
function PublicWebsite() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State management
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [activeCompanyId, setActiveCompanyId] = useState<string | null>(null);
  const [activeIndustryId, setActiveIndustryId] = useState<string | null>(null);

  // Sync currentPage with URL on initial load and URL changes
  useEffect(() => {
    const path = location.pathname;
    const pageMap: { [key: string]: string } = {
      "/": "home",
      "/who-we-are": "who-we-are",
      "/what-we-do": "what-we-do",
      "/our-companies": "our-companies",
      "/industries": "industries",
      "/global-presence": "global-presence",
      "/investors": "investors",
      "/insights": "insights",
      "/careers": "careers",
      "/leadership": "leadership",
      "/sustainability": "sustainability",
      "/contact": "contact"
    };
    
    // Extract page from path (handle nested routes)
    const pageKey = Object.keys(pageMap).find(key => path === key || path.startsWith(key + "/"));
    if (pageKey) {
      setCurrentPage(pageMap[pageKey]);
    }
  }, [location]);

  // Navigation handler that updates both state and URL
  const handleNavigation = (page: string, path: string, companyId?: string | null, industryId?: string | null) => {
    setCurrentPage(page);
    if (companyId !== undefined) setActiveCompanyId(companyId || null);
    if (industryId !== undefined) setActiveIndustryId(industryId || null);
    navigate(path);
  };

  // Render page based on currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home 
            setCurrentPage={(page: string) => handleNavigation(page, "/")}
            setActiveCompanyId={setActiveCompanyId} 
            setActiveIndustryId={setActiveIndustryId} 
          />
        );
      case "who-we-are":
        return <WhoWeAre />;
      case "what-we-do":
        return <WhatWeDo />;
      case "our-companies":
        return (
          <OurCompanies 
            activeCompanyId={activeCompanyId} 
            setActiveCompanyId={setActiveCompanyId} 
          />
        );
      case "industries":
        return (
          <Industries 
            activeIndustryId={activeIndustryId} 
            setActiveIndustryId={setActiveIndustryId} 
          />
        );
      case "global-presence":
        return <GlobalPresence />;
      case "investors":
        return <Investors />;
      case "insights":
        return <Insights />;
      case "careers":
        return <Careers />;
      case "leadership":
        return <LeadershipPage />;
      case "sustainability":
        return <Sustainability />;
      case "contact":
        return <Contact />;
      default:
        return (
          <Home 
            setCurrentPage={(page: string) => handleNavigation(page, "/")}
            setActiveCompanyId={setActiveCompanyId} 
            setActiveIndustryId={setActiveIndustryId} 
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-charcoal-50 select-none">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={(page: string) => {
          const pathMap: { [key: string]: string } = {
            "home": "/",
            "who-we-are": "/who-we-are",
            "what-we-do": "/what-we-do",
            "our-companies": "/our-companies",
            "industries": "/industries",
            "global-presence": "/global-presence",
            "investors": "/investors",
            "insights": "/insights",
            "careers": "/careers",
            "leadership": "/leadership",
            "sustainability": "/sustainability",
            "contact": "/contact"
          };
          handleNavigation(page, pathMap[page] || "/");
        }}
        setActiveCompanyId={setActiveCompanyId}
        setActiveIndustryId={setActiveIndustryId}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (activeCompanyId || "") + (activeIndustryId || "")}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer 
        setCurrentPage={(page: string) => {
          const pathMap: { [key: string]: string } = {
            "home": "/",
            "who-we-are": "/who-we-are",
            "what-we-do": "/what-we-do",
            "our-companies": "/our-companies",
            "industries": "/industries",
            "global-presence": "/global-presence",
            "investors": "/investors",
            "insights": "/insights",
            "careers": "/careers",
            "leadership": "/leadership",
            "sustainability": "/sustainability",
            "contact": "/contact"
          };
          handleNavigation(page, pathMap[page] || "/");
        }}
        setActiveCompanyId={setActiveCompanyId}
        setActiveIndustryId={setActiveIndustryId}
      />
    </div>
  );
}

// -----------------------------------------------------------------------------
// Unified Routes Controller App Setup
// -----------------------------------------------------------------------------
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<ContactPage />} />
          <Route path="blogs" element={<BlogsPage />} />
          <Route path="blogs/create" element={<CreateBlogPage />} />
          <Route path="blogs/edit/:id" element={<CreateBlogPage />} />
          <Route path="job-listings" element={<CareerManager />} />
          <Route path="job-applications" element={<CareersPage />} />
          <Route path="job-applications/create" element={<CreateJobPage />} />
          <Route path="job-applications/edit/:id" element={<CreateJobPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
        </Route>

        {/* Public routes */}
        <Route path="/*" element={<PublicWebsite />} />
      </Routes>
    </BrowserRouter>
  );
}