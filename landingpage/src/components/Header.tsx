"use client";

import Image from "next/image";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-30 py-4 border-b border-white/10 backdrop-blur-md bg-slate-950">
      
      <Image
        src="/logo.svg"
        alt="logo"
        width={150}
        height={40}
        priority
      />

      <button className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg transition-all duration-200 hover:bg-indigo-700 hover:shadow-[0_0_20px_rgba(99,102,241,0.6)] hover:scale-105 active:scale-95">
  Login
</button>



    </header>
  );
};

export default Header;
