import React from 'react';


export default function LoginModal() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button className="btn btn-outline" onClick={() => setOpen(true)}>Login</button>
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
            background: 'linear-gradient(135deg, #fff 60%, #fef9c3 100%)',
            borderRadius: '18px',
            boxShadow: '0 8px 32px rgba(120,120,60,0.18)',
            padding: '2.5rem 2rem',
            minWidth: 320,
            maxWidth: '90vw',
            position: 'relative',
            border: '2px solid #facc15',
            animation: 'modalPop .3s cubic-bezier(.4,2,.6,1)'
          }}>
            <button onClick={() => setOpen(false)} style={{
              position: 'absolute',
              top: 12,
              right: 16,
              background: 'transparent',
              border: 'none',
              fontSize: 22,
              color: '#facc15',
              cursor: 'pointer',
              fontWeight: 700
            }}>&times;</button>
            <h2 style={{fontSize: '1.4rem', fontWeight: 700, marginBottom: 16, color: '#a16207'}}>Login</h2>
            <input type="text" placeholder="Username" style={{marginBottom: 12, width: '100%', padding: 8, borderRadius: 6, border: '1px solid #fde68a'}} />
            <input type="password" placeholder="Password" style={{marginBottom: 16, width: '100%', padding: 8, borderRadius: 6, border: '1px solid #fde68a'}} />
            <button style={{width: '100%', background: '#facc15', color: '#fff', padding: '10px 0', borderRadius: 8, fontWeight: 600, fontSize: 16, border: 'none', boxShadow: '0 2px 8px #facc1533', letterSpacing: 1}}>Login</button>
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
