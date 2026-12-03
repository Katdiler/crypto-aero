export default function AeroBackground() {
  const bubbles = [
    { size: 120, top: "10%", left: "5%", delay: "0s" },
    { size: 80, top: "60%", left: "80%", delay: "2s" },
    { size: 160, top: "75%", left: "15%", delay: "4s" },
    { size: 60, top: "20%", left: "70%", delay: "1s" },
    { size: 100, top: "40%", left: "45%", delay: "3s" },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Sol/brillo superior */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-radial from-yellow-100/60 via-sky-200/30 to-transparent blur-3xl" />
      {/* Nubes suaves */}
      <div className="absolute top-10 left-1/4 w-[500px] h-40 bg-white/40 rounded-full blur-3xl" />
      <div className="absolute top-32 right-10 w-[400px] h-32 bg-white/30 rounded-full blur-3xl" />

      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute rounded-full gpu animate-float"
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(126,200,227,0.3) 60%, rgba(126,200,227,0) 100%)",
            border: "1px solid rgba(255,255,255,0.6)",
            boxShadow: "inset 0 0 20px rgba(255,255,255,0.5)",
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
}
