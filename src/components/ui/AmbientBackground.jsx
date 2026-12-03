import React from "react";

const AmbientBackground = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Dusty Purple Radial Ambient Lighting */}
      <div
        className="absolute -top-48 -left-40 w-[560px] h-[560px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(118, 98, 127, 0.55) 0%, rgba(23, 21, 27, 0) 70%)",
        }}
      />
      <div
        className="absolute top-1/3 -right-48 w-[520px] h-[520px] rounded-full opacity-20 blur-[150px] hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(169, 149, 184, 0.35) 0%, rgba(23, 21, 27, 0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-48 left-1/4 w-[480px] h-[480px] rounded-full opacity-15 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(198, 167, 107, 0.25) 0%, rgba(23, 21, 27, 0) 70%)",
        }}
      />

      {/* Architectural Grid & Subtle Grain */}
      <div className="absolute inset-0 bg-architectural-grid opacity-70" />
      <div className="absolute inset-0 bg-noise" />
    </div>
  );
};

export default AmbientBackground;
