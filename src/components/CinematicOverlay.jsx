export default function CinematicOverlay({ text, active }) {
  return (
    <>
      <style>{`
        .cin-bar-top, .cin-bar-bot {
          position:absolute; left:0; right:0;
          background:#0a0502; height:0;
          transition: height 0.8s cubic-bezier(0.77,0,0.175,1);
        }
        .cin-bar-top { top:0; }
        .cin-bar-bot { bottom:0; }
        .cin-overlay.active .cin-bar-top,
        .cin-overlay.active .cin-bar-bot { height:16vh; }
        .cin-text {
          font-family:'Pinyon Script',cursive;
          color:#e8c06a;
          font-size: clamp(2rem,6vw,3.5rem);
          text-shadow:0 0 30px rgba(200,150,60,0.5);
          opacity:0; transform:scale(0.92);
          transition: opacity 0.6s 0.45s ease, transform 0.6s 0.45s ease;
          z-index:2; text-align:center; padding:0 2rem;
        }
        .cin-overlay.active .cin-text { opacity:1; transform:scale(1); }
      `}</style>
      <div
        className={`cin-overlay ${active ? 'active' : ''}`}
        style={{
          position:'fixed', inset:0, zIndex:150, pointerEvents: active ? 'all' : 'none',
          display:'flex', alignItems:'center', justifyContent:'center',
          opacity: active ? 1 : 0, transition:'opacity 0.5s ease',
        }}
      >
        <div className="cin-bar-top" />
        <div className="cin-bar-bot" />
        <p className="cin-text">{text}</p>
      </div>
    </>
  )
}