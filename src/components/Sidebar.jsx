import React from 'react';

export default function Sidebar({ children, open, setOpen }) {
  // Responsive state
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sidebar styles
  const sidebarStyle = isMobile
    ? {
        width: open ? '100vw' : 0,
        minWidth: open ? '100vw' : 0,
        height: open ? '100vh' : 0,
        minHeight: open ? '100vh' : 0,
        background: 'linear-gradient(135deg, #eef2ff 60%, #6366f1 100%)',
        boxShadow: open ? '0 0 32px #6366f122' : 'none',
        padding: open ? '2rem 1rem 1rem 1rem' : 0,
        display: 'flex',
        flexDirection: 'column',
        gap: open ? 18 : 0,
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        overflow: 'hidden',
        transition: 'width 0.2s, min-width 0.2s, height 0.2s, min-height 0.2s, padding 0.2s, gap 0.2s',
      }
    : {
        width: open ? 220 : 0,
        minWidth: open ? 220 : 0,
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #eef2ff 60%, #6366f1 100%)',
        boxShadow: '2px 0 12px #6366f122',
        padding: open ? '2rem 1rem 1rem 1rem' : 0,
        display: 'flex',
        flexDirection: 'column',
        gap: open ? 18 : 0,
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
        overflow: 'hidden',
        transition: 'width 0.2s, min-width 0.2s, padding 0.2s, gap 0.2s',
      };

  // Icon button styles
  const iconBtnStyle = isMobile
    ? {
        position: 'fixed',
        right: 18,
        top: 18,
        zIndex: 2001,
        background: '#6366f1',
        color: '#fff',
        border: 'none',
        borderRadius: '50%',
        width: 48,
        height: 48,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 12px #6366f133',
        cursor: 'pointer',
        transition: 'background 0.2s',
      }
    : {
        position: 'fixed',
        left: open ? 200 : 0,
        top: 24,
        zIndex: 200,
        background: '#6366f1',
        color: '#fff',
        border: 'none',
        borderRadius: '0 8px 8px 0',
        width: 32,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '2px 0 8px #6366f122',
        cursor: 'pointer',
        transition: 'left 0.2s',
      };

  return (
    <>
      {/* Icon button: only show on mobile/tablet or desktop as needed */}
      {(isMobile || (!isMobile && true)) && (
        <button
          onClick={() => setOpen((v) => !v)}
          style={isMobile ? iconBtnStyle : iconBtnStyle}
          aria-label={open ? 'Close sidebar' : 'Open sidebar'}
        >
          {open ? (
            isMobile ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            )
          ) : (
            isMobile ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            )
          )}
        </button>
      )}
      <aside style={sidebarStyle}>
        {open && <h2 style={{fontWeight: 700, fontSize: 22, color: '#3730a3', marginBottom: 18}}>POC Sidebar</h2>}
        {open && children}
      </aside>
    </>
  );
}
