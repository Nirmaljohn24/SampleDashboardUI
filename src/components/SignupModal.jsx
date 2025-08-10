import React from 'react';


export default function SignupModal() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button className="btn btn-outline" onClick={() => setOpen(true)}>Sign Up</button>
      {open && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #fff 60%, #e0e7ff 100%)',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(60,60,120,0.13)',
            padding: '1.5rem 1.2rem',
            minWidth: 250,
            maxWidth: 320,
            position: 'relative',
            border: '2px solid #6366f1',
            animation: 'modalPop .3s cubic-bezier(.4,2,.6,1)'
          }}>
            <button onClick={() => setOpen(false)} style={{
              position: 'absolute',
              top: 8,
              right: 12,
              background: 'transparent',
              border: 'none',
              fontSize: 20,
              color: '#6366f1',
              cursor: 'pointer',
              fontWeight: 700
            }}>&times;</button>
            <h2 style={{fontSize: '1.1rem', fontWeight: 700, marginBottom: 12, color: '#3730a3', textAlign: 'center'}}>Sign Up</h2>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: 14}}>
              <label htmlFor="file-upload" style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: 'rgba(99,102,241,0.08)',
                border: '2px dashed #6366f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <svg width="28" height="28" fill="#6366f1" viewBox="0 0 24 24"><path d="M12 16v-8m0 0l-3 3m3-3l3 3" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="#6366f1" strokeWidth="2" fill="none"/></svg>
                <input id="file-upload" type="file" style={{
                  opacity: 0,
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  cursor: 'pointer',
                }} />
              </label>
            </div>
            <input type="text" placeholder="Name" style={{marginBottom: 10, width: '100%', padding: 7, borderRadius: 6, border: '1px solid #c7d2fe'}} />
            <input type="email" placeholder="Email" style={{marginBottom: 10, width: '100%', padding: 7, borderRadius: 6, border: '1px solid #c7d2fe'}} />
            <input type="tel" placeholder="Mobile Number" style={{marginBottom: 14, width: '100%', padding: 7, borderRadius: 6, border: '1px solid #c7d2fe'}} />
            <button style={{width: '100%', background: '#6366f1', color: '#fff', padding: '9px 0', borderRadius: 8, fontWeight: 600, fontSize: 15, border: 'none', boxShadow: '0 2px 8px #6366f133', letterSpacing: 1}}>Register</button>
          </div>
        </div>
      )}
      <style>{`
        @keyframes modalPop {
          0% { transform: scale(0.8) translateY(40px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}
