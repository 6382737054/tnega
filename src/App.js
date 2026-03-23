import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginComponent from './components/LoginComponent';
import NGORegistration from './components/Register';
import Dashboard from './pages/Dashboard';
import AppHeader from './components/Header';
import NewNOCRequest from './pages/TankSelection';
import NOCDetails from './pages/NocDetails';
import WorkflowPage from './pages/WorkflowPage';
import HomePage from './pages/HomePage';
import LandingNavbar from './components/LandingNavbar';
import LandingPageFooter from './components/LandingFooter';
import ApplicationWorkflow from './pages/ApplicationWorkflow';
import DocumentsPage from './pages/Documents';
import GuidelinesPage from './pages/GuideLines';
import FAQPage from './pages/FAQ';
import GalleryPage from './pages/Gallery';
import ContactPage from './pages/ContactUs';
// Layout component for pages that need header
const ProtectedLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />
      {children}
    </div>
  );
};

// Layout component for auth pages (no header)
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
};

// Layout component for landing page (with landing navbar and footer)
const LandingLayout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <LandingNavbar />
      {children}
      <LandingPageFooter />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <div className="App min-h-screen">
        <Routes>
          {/* Landing page - with landing navbar */}
          <Route 
            path="/" 
            element={
              <LandingLayout>
                <HomePage />
              </LandingLayout>
            } 
          />
            <Route 
            path="/contact" 
            element={
              <LandingLayout>
                <ContactPage />
              </LandingLayout>
            } 
          />
              <Route 
            path="/guidelines" 
            element={
              <LandingLayout>
                <GuidelinesPage/>
              </LandingLayout>
            } 
          />
                     <Route 
            path="/gallery" 
            element={
              <LandingLayout>
                <GalleryPage/>
              </LandingLayout>
            } 
          />
             <Route 
            path="/documents" 
            element={
              <LandingLayout>
                <DocumentsPage />
              </LandingLayout>
            } 
          />
                <Route 
            path="/faq" 
            element={
              <LandingLayout>
                <FAQPage />
              </LandingLayout>
            } 
          />
                 <Route 
            path="/application-workflow" 
            element={
              <LandingLayout>
                <ApplicationWorkflow/>
              </LandingLayout>
            } 
          />
          {/* Auth routes - no header */}
          <Route 
            path="/login" 
            element={
              <AuthLayout>
                <LoginComponent />
              </AuthLayout>
            } 
          />
          <Route 
            path="/register" 
            element={
              <AuthLayout>
                <NGORegistration />
              </AuthLayout>
            } 
          />
                            
          {/* Protected routes - with header */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedLayout>
                <Dashboard />
              </ProtectedLayout>
            } 
          />
                            
          <Route 
            path="/workflow" 
            element={
              <ProtectedLayout>
                <WorkflowPage />
              </ProtectedLayout>
            } 
          />
     
          <Route 
            path="/new-noc-request" 
            element={
              <ProtectedLayout>
                <NewNOCRequest />
              </ProtectedLayout>
            } 
          />
          <Route 
            path="/noc-details" 
            element={
              <ProtectedLayout>
                <NOCDetails />
              </ProtectedLayout>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;