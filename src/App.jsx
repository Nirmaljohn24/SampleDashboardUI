
import React from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import PocInfo from './components/PocInfo';
import PocLinks from './components/PocLinks';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';


function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [view, setView] = React.useState('dashboard');

  // Navigation click handler
  const handleNav = (v) => setView(v);

  return (
    <div style={{display: 'flex', minHeight: '100vh'}}>
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen}>
        <PocLinks onNav={handleNav} activeView={view} />
        <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10}}>
          <LoginModal />
          <SignupModal />
        </div>
      </Sidebar>
      <main style={{
        marginLeft: sidebarOpen ? 220 : 0,
        flex: 1,
        background: view === 'products' ? '#fff7ed' : '#f8fafc',
        minHeight: '100vh',
        padding: '2.5rem 1.5rem',
        transition: 'margin-left 0.2s, background 0.2s',
      }}>
        {view === 'dashboard' && (
          <>
            <Dashboard />
            <div style={{marginTop: 32, background: '#e0e7ff', borderRadius: 12, padding: 24, color: '#3730a3', fontWeight: 500}}>
              <h2 style={{fontSize: 20, fontWeight: 700, marginBottom: 8}}>Dashboard Details</h2>
              <ul style={{marginLeft: 18}}>
                <li>• Overview of all products and categories</li>
                <li>• Quick access to login and signup</li>
                <li>• Search and filter products</li>
                <li>• Modern, responsive layout</li>
              </ul>
            </div>
          </>
        )}
        {view === 'products' && (
          <div style={{padding: 24, borderRadius: 12, background: '#fef3c7', boxShadow: '0 2px 12px #fbbf2433'}}>
            <h2 style={{fontSize: 22, fontWeight: 700, color: '#b45309', marginBottom: 18}}>Products Showcase</h2>
            <p style={{color: '#92400e', marginBottom: 18}}>Browse all available products with a unique look and feel for this section.</p>
            <Dashboard hideHeader hideSearch />
            <div style={{marginTop: 24, color: '#b45309', fontWeight: 500}}>
              <ul>
                <li>• Distinct products view</li>
                <li>• Custom background and highlight</li>
                <li>• All product cards visible</li>
                <li>• Ready for future enhancements</li>
              </ul>
            </div>
          </div>
        )}
        {view === 'about' && (
          <div style={{padding: 32, borderRadius: 16, background: 'linear-gradient(135deg, #e0e7ff 60%, #6366f1 100%)', color: '#3730a3', boxShadow: '0 2px 12px #6366f133', marginTop: 24}}>
            <h2 style={{fontSize: 26, fontWeight: 700, marginBottom: 18}}>About POC Project</h2>
            <p style={{fontSize: 17, marginBottom: 16}}>
              This POC (Proof of Concept) project demonstrates a modern, responsive e-commerce dashboard with sidebar navigation, product management, and custom modal interactions. It is built using React and Vite, and showcases best practices for UI/UX and code organization.
            </p>
            <ul style={{marginLeft: 18, fontSize: 16}}>
              <li>• Responsive sidebar with mobile and desktop support</li>
              <li>• Add, search, and filter products</li>
              <li>• Custom modals for product management</li>
              <li>• Clean, maintainable code structure</li>
              <li>• Easily extensible for future features</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
