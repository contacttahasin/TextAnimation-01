import ParticleText from '@/components/ParticleText';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-[#09090f] px-6 py-16">
      <div className="h-[360px] w-full bg-[#09090f]">
        <ParticleText
          text="Future Interfaces"
          particleSize={2.2}
          density={4}
          color="#f8fafc"
          highlightColor="#8b5cf6"
          scatter={190}
          gatherDuration={1600}
          stagger={420}
          pointerRepel={42}
          repelRadius={120}
          idleDrift={0.8}
          trigger="mount"
          fontSize="clamp(3.5rem, 13vw, 9rem)"
          fontWeight={800}
          fontFamily="inherit"
          glow
        />
      </div>

      <p className="max-w-xl text-center text-sm text-slate-400">
        Move the pointer across the text to push the particles around. Built with Next.js, TypeScript,
        Tailwind CSS and a single canvas element.
      </p>
    </main>
  );
}
