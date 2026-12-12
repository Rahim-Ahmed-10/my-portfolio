const AmbientBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Subtle Top-Center Ambient Sheen */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] max-w-[140vw] h-[420px] opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.14), rgba(15, 23, 42, 0.04) 65%, transparent 100%)',
        }}
      />

      {/* Subtle Bottom-Right Depth Tone */}
      <div
        className="absolute -bottom-40 -right-32 w-[680px] max-w-[120vw] h-[380px] opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.1), transparent 70%)',
        }}
      />

      {/* Subtle Editorial Grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 15%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 15%, #000 35%, transparent 100%)',
        }}
      />

      {/* Fine Grain Overlay (if /noise.svg exists in public/) */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay bg-repeat"
        style={{ backgroundImage: "url('/noise.svg')" }}
      />
    </div>
  );
};

export default AmbientBackground;