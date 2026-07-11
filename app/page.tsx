"use client";

import Image from "next/image";
import Link from "next/link";
import { Sparkles, Zap, Compass, Gamepad2, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen md:h-screen w-full bg-slate-50/50 bg-grid-pattern overflow-x-hidden md:overflow-hidden flex flex-col font-sans select-none">
      
      {/* Decorative Blurs */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-pokemon-yellow/20 blur-3xl -z-10 animate-pulse duration-[6s]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-pokemon-blue/10 blur-3xl -z-10 animate-pulse duration-[8s]" />
      <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-pokemon-blue/10 blur-3xl -z-10" />

      {/* Decorative SVG Icons (Lightning & Stars) */}
      <div className="absolute top-[20%] left-[8%] text-pokemon-yellow/30 animate-bounce duration-[4s] -z-10 hidden md:block">
        <Zap size={32} className="fill-current" />
      </div>
      <div className="absolute bottom-[25%] left-[45%] text-pokemon-blue/20 animate-pulse duration-[3s] -z-10 hidden md:block">
        <Sparkles size={28} className="fill-current" />
      </div>
      <div className="absolute top-[15%] right-[40%] text-pokemon-yellow/20 animate-bounce duration-[5s] -z-10 hidden md:block">
        <Sparkles size={24} />
      </div>

      {/* Header */}
      <header className="w-full h-20 px-6 md:px-12 flex items-center justify-between border-b border-slate-100 bg-white/70 backdrop-blur-md z-50">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-pokemon-yellow flex items-center justify-center shadow-md shadow-pokemon-yellow/30 group-hover:rotate-12 transition-transform duration-300">
            <Compass className="text-pokemon-blue-dark w-5.5 h-5.5" />
          </div>
          <span className="font-extrabold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-pokemon-blue to-pokemon-blue-dark bg-clip-text text-transparent">
            포켓몬 탐험대
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          <a
            href="#"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 text-slate-600 hover:text-pokemon-blue hover:bg-slate-100"
          >
            포켓몬 소개
          </a>
          <Link
            href="/dogam"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 text-slate-600 hover:text-pokemon-blue hover:bg-slate-100"
          >
            포켓몬 도감
          </Link>
          <a
            href="#"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 bg-pokemon-blue text-white hover:bg-pokemon-blue-dark shadow-md shadow-pokemon-blue/20 hover:shadow-lg hover:shadow-pokemon-blue/30 hover:-translate-y-0.5"
          >
            모험 시작
          </a>
        </nav>

        {/* Mobile Navigation Short Menu */}
        <div className="md:hidden flex items-center">
          <a
            href="#"
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-pokemon-blue text-white text-xs font-bold shadow-md shadow-pokemon-blue/20"
          >
            <Gamepad2 size={14} />
            모험 시작
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-4 items-center justify-center py-8 md:py-0">
        
        {/* Left Section: Copy and Actions */}
        <div className="md:col-span-6 flex flex-col justify-center text-center md:text-left z-20">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 self-center md:self-start px-4 py-1.5 rounded-full bg-pokemon-yellow/15 border border-pokemon-yellow/30 text-pokemon-yellow-dark text-xs md:text-sm font-bold mb-6 animate-fadeIn opacity-0">
            <Zap size={14} className="fill-pokemon-yellow" />
            <span>신나는 포켓몬 세계 ⚡</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15] mb-6 animate-fadeInUp opacity-0">
            오늘, 어떤 <br />
            <span className="relative inline-block text-pokemon-blue mt-1">
              포켓몬
              <span className="absolute bottom-1 left-0 w-full h-3 bg-pokemon-yellow/30 -z-10 rounded-full" />
            </span>
            을 만나 볼래?
          </h1>

          {/* Description */}
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-8 mx-auto md:mx-0 animate-fadeInUp opacity-0 animation-delay-200">
            서로 다른 모습과 특별한 능력을 가진 포켓몬을 만나 보세요. <br className="hidden sm:inline" />
            새로운 포켓몬과 함께 신나는 모험을 시작해요!
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 animate-fadeInUp opacity-0 animation-delay-400">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-pokemon-yellow hover:bg-pokemon-yellow-light text-slate-900 font-extrabold text-base shadow-lg shadow-pokemon-yellow/20 hover:shadow-xl hover:shadow-pokemon-yellow/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group">
              <span>포켓몬 만나기</span>
              <Sparkles size={18} className="fill-current text-amber-600 group-hover:animate-pulse" />
            </button>
            
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-pokemon-blue text-slate-700 hover:text-pokemon-blue font-bold text-base hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2">
              <span>포켓몬 알아보기</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right Section: Hero Image */}
        <div className="md:col-span-6 w-full flex items-center justify-center z-10 animate-fadeIn opacity-0 animation-delay-600">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px] flex items-center justify-center">
            
            {/* Visual Frame Background behind Pokemon */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-pokemon-yellow/10 to-pokemon-blue/15 border-4 border-dashed border-white shadow-2xl backdrop-blur-[2px] animate-pulse duration-[5s] -z-10" />
            
            {/* Floating Container */}
            <div className="relative w-full h-full flex items-center justify-center p-8 animate-float">
              <Image
                src="/pokemon-hero.jpg"
                alt="포켓몬 이미지"
                width={360}
                height={360}
                className="object-contain drop-shadow-[0_20px_50px_rgba(255,203,5,0.25)] rounded-full border-8 border-white bg-white"
                priority
              />
            </div>

            {/* Sparkle decorative circles around Pikachu */}
            <div className="absolute top-12 right-12 w-6 h-6 rounded-full bg-pokemon-yellow animate-ping opacity-75 hidden md:block duration-[3s]" />
            <div className="absolute bottom-20 left-12 w-4 h-4 rounded-full bg-pokemon-blue animate-ping opacity-75 hidden md:block duration-[4s]" />
          </div>
        </div>

      </main>
    </div>
  );
}
