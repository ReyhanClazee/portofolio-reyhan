'use client';
// LogoLoop ala React Bits (https://reactbits.dev/animations/logo-loop):
// deretan logo berjalan pelan, pause saat hover, hormati reduced motion.
const LOGOS = ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Rust', 'Vite', 'Tauri', 'Android', 'Vercel', 'Git', 'GitHub', 'Remotion'];

export default function LogoLoop() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <div className="logoloop" aria-label="Teknologi yang dipakai">
      <div className="logoloop-track">
        {row.map((name, i) => (
          <span className="logo-chip" key={i}>{name}</span>
        ))}
      </div>
    </div>
  );
}
