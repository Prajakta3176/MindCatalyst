import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LoginPage from './pages/login';

import RoleSelect from "pages/login/components/RoleSelect";
import LandingPage from "pages/landing-page/LandingPage";
import Dashboard from "pages/dashboard/Dashboard";
import LoginForm from "pages/login/components/LoginForm";
import TimetableGeneration from "pages/admin/timetable-generation";
import FacultyManagement from "pages/admin/faculty-management";
import TimetableView from "pages/admin/timetable-view";
import CurriculumManagement from "pages/admin/curriculum-management";
import DataManagement from "pages/admin/data-management";


const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<RoleSelect />} />
        <Route path="/auth/:role" element={<LoginForm />} />
       <Route path="/:role/dashboard" element={<Dashboard />} />


       <Route path="/data-management" element={<DataManagement />} />
        <Route path="/timetable-generation" element={<TimetableGeneration />} />
        <Route path="/faculty-management" element={<FacultyManagement />} />
        <Route path="/timetable-view" element={<TimetableView />} />
        <Route path="/curriculum-management" element={<CurriculumManagement />} />

        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
