"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, Sparkles, X, ChevronLeft, ChevronRight, RefreshCw, Info, Scale, ArrowUp } from "lucide-react";
import { POKEMON_NAMES, TYPE_TRANSLATIONS, TYPE_COLORS } from "./pokemonNames";

interface PokemonStat {
  name: string;
  value: number;
}

interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  stats: PokemonStat[];
}

const STAT_NAMES: Record<string, string> = {
  hp: "체력 (HP)",
  attack: "공격력",
  defense: "방어력",
  "special-attack": "특수 공격",
  "special-defense": "특수 방어",
  speed: "스피드"
};

const STAT_COLORS: Record<string, string> = {
  hp: "bg-red-500",
  attack: "bg-orange-500",
  defense: "bg-blue-500",
  "special-attack": "bg-purple-500",
  "special-defense": "bg-indigo-500",
  speed: "bg-green-500"
};

export default function DogamPage() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  const ITEMS_PER_PAGE = 24;

  const fetchPokemonData = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch 151 Pokemon list (Generation 1)
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      if (!res.ok) throw new Error("포켓몬 목록을 불러오지 못했습니다.");
      const listData = await res.json();

      // 2. Fetch details for each Pokemon in parallel
      const detailPromises = listData.results.map(async (item: { name: string; url: string }) => {
        const detailRes = await fetch(item.url);
        if (!detailRes.ok) throw new Error(`${item.name}의 상세 정보를 불러오지 못했습니다.`);
        const d = await detailRes.json();
        
        return {
          id: d.id,
          name: POKEMON_NAMES[d.name] || d.name, // Map to Korean if available
          image: d.sprites.other["official-artwork"].front_default || d.sprites.front_default,
          types: d.types.map((t: any) => t.type.name),
          height: d.height / 10, // decimeters to meters
          weight: d.weight / 10, // hectograms to kg
          stats: d.stats.map((s: any) => ({
            name: s.stat.name,
            value: s.base_stat
          }))
        };
      });

      const fullData = await Promise.all(detailPromises);
      setPokemonList(fullData);
    } catch (err: any) {
      setError(err.message || "알 수 없는 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemonData();
  }, []);

  // Filter pokemon based on selected type
  const filteredList = selectedType === "all"
    ? pokemonList
    : pokemonList.filter(p => p.types.includes(selectedType));

  // Pagination calculation
  const totalItems = filteredList.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;
  const activePage = currentPage > totalPages ? totalPages : currentPage;
  
  const startIndex = (activePage - 1) * ITEMS_PER_PAGE;
  const paginatedList = filteredList.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    setCurrentPage(1); // Reset to first page
  };

  // Pad ID for clean Pokédex numbering (e.g. 1 -> #001)
  const formatId = (id: number) => {
    return `#${id.toString().padStart(3, "0")}`;
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-50/50 bg-grid-pattern flex flex-col font-sans select-none">
      
      {/* Decorative Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-pokemon-yellow/10 blur-3xl -z-10" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-pokemon-blue/10 blur-3xl -z-10" />

      {/* Header */}
      <header className="w-full h-20 px-6 md:px-12 flex items-center justify-between border-b border-slate-100 bg-white/70 backdrop-blur-md z-40 sticky top-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-pokemon-yellow flex items-center justify-center shadow-md shadow-pokemon-yellow/30 group-hover:rotate-12 transition-transform duration-300">
            <Compass className="text-pokemon-blue-dark w-5.5 h-5.5" />
          </div>
          <span className="font-extrabold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-pokemon-blue to-pokemon-blue-dark bg-clip-text text-transparent">
            포켓몬 탐험대
          </span>
        </Link>
        <Link 
          href="/" 
          className="px-5 py-2 rounded-full border border-slate-200 hover:border-pokemon-blue text-slate-600 hover:text-pokemon-blue font-bold text-sm bg-white hover:bg-slate-50 transition-all duration-300 shadow-sm"
        >
          홈으로 가기
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-10 flex flex-col">
        
        {/* Intro */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
            포켓몬 도감 🗺️
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            원하는 타입별로 필터링하고 카드를 클릭해 포켓몬들의 상세한 스탯(능력치, 키, 몸무게) 정보를 알아보세요!
          </p>
        </div>

        {/* Filters */}
        <div className="w-full bg-white border border-slate-100 p-4.5 rounded-2xl md:rounded-full shadow-sm mb-8 flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth">
          <button
            onClick={() => handleTypeChange("all")}
            className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-extrabold transition-all duration-300 flex-shrink-0 ${
              selectedType === "all"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            전체 보기
          </button>
          {Object.entries(TYPE_TRANSLATIONS).map(([eng, kor]) => {
            const styles = TYPE_COLORS[eng];
            const isSelected = selectedType === eng;
            return (
              <button
                key={eng}
                onClick={() => handleTypeChange(eng)}
                className={`px-4 py-2.5 rounded-full text-xs md:text-sm font-bold border-2 transition-all duration-300 flex-shrink-0 ${
                  isSelected
                    ? `${styles.badgeBg} text-white border-transparent shadow-md`
                    : `bg-white ${styles.text} ${styles.border} hover:${styles.bg}`
                }`}
              >
                {kor}
              </button>
            );
          })}
        </div>

        {/* Loading State (Skeleton Card Grid) */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 flex-1">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
              <div key={idx} className="bg-white rounded-2xl border-2 border-slate-100 p-6 flex flex-col items-center justify-between h-[280px] animate-pulse">
                <div className="w-full flex justify-end">
                  <div className="w-10 h-4 bg-slate-200 rounded" />
                </div>
                <div className="w-28 h-28 bg-slate-200 rounded-full my-4" />
                <div className="w-24 h-6 bg-slate-200 rounded mb-2" />
                <div className="w-16 h-5 bg-slate-100 rounded-full" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-500 mb-4 animate-bounce">
              <Info size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">포켓몬을 만나지 못했습니다!</h3>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed mb-6">{error}</p>
            <button
              onClick={fetchPokemonData}
              className="px-6 py-3 rounded-full bg-pokemon-blue text-white font-extrabold text-sm shadow-lg shadow-pokemon-blue/20 hover:shadow-xl hover:shadow-pokemon-blue/30 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              <RefreshCw size={16} />
              <span>다시 시도하기</span>
            </button>
          </div>
        )}

        {/* Card Grid Content */}
        {!loading && !error && (
          <>
            {paginatedList.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
                <h3 className="text-lg font-bold text-slate-800">해당 타입의 포켓몬을 찾을 수 없습니다.</h3>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 flex-1">
                {paginatedList.map((p) => {
                  const primaryType = p.types[0];
                  const typeStyle = TYPE_COLORS[primaryType] || TYPE_COLORS["normal"];

                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPokemon(p)}
                      className={`relative bg-white rounded-2xl border-2 border-slate-100 hover:border-pokemon-blue/30 p-5 flex flex-col items-center justify-between h-[280px] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group`}
                    >
                      {/* Top metadata */}
                      <div className="w-full flex justify-between items-center text-xs font-bold text-slate-400">
                        <span>{formatId(p.id)}</span>
                      </div>

                      {/* Image frame */}
                      <div className={`w-28 h-28 rounded-full ${typeStyle.bg}/60 flex items-center justify-center relative p-3 group-hover:bg-opacity-100 transition-colors duration-300`}>
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={100}
                          height={100}
                          className="object-contain transform group-hover:scale-115 transition-transform duration-300"
                        />
                      </div>

                      {/* Info */}
                      <div className="text-center w-full">
                        <h4 className="font-extrabold text-base md:text-lg text-slate-800 group-hover:text-pokemon-blue transition-colors duration-300 mb-2 truncate">
                          {p.name}
                        </h4>
                        
                        {/* Type Badges */}
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {p.types.map((type) => {
                            const badgeStyle = TYPE_COLORS[type] || TYPE_COLORS["normal"];
                            return (
                              <span
                                key={type}
                                className={`px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-bold border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                              >
                                {TYPE_TRANSLATIONS[type] || type}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12 py-4">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={activePage === 1}
                  className={`w-11 h-11 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-600 hover:text-pokemon-blue hover:border-pokemon-blue disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-sm`}
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="font-extrabold text-sm text-slate-700">
                  {activePage} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={activePage === totalPages}
                  className={`w-11 h-11 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-600 hover:text-pokemon-blue hover:border-pokemon-blue disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-sm`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Pokemon Detail Modal */}
      {selectedPokemon && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPokemon(null)}
        >
          {/* Modal Container */}
          <div 
            className="bg-white rounded-3xl w-full max-w-md md:max-w-lg p-6 md:p-8 shadow-2xl relative animate-fadeInUp flex flex-col max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()} // Stop propagation from closing modal
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedPokemon(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-all duration-300"
            >
              <X size={20} />
            </button>

            {/* Modal Body */}
            <div className="flex flex-col items-center">
              
              {/* Id & Name */}
              <span className="text-sm font-extrabold text-slate-400 mb-1">
                {formatId(selectedPokemon.id)}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-3">
                {selectedPokemon.name}
              </h3>

              {/* Types */}
              <div className="flex gap-2 mb-6">
                {selectedPokemon.types.map((type) => {
                  const style = TYPE_COLORS[type] || TYPE_COLORS["normal"];
                  return (
                    <span
                      key={type}
                      className={`px-3 py-1 rounded-full text-xs font-black border ${style.bg} ${style.text} ${style.border}`}
                    >
                      {TYPE_TRANSLATIONS[type] || type}
                    </span>
                  );
                })}
              </div>

              {/* Artwork Container */}
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-slate-100 to-slate-50 flex items-center justify-center relative p-6 mb-6 shadow-inner border border-slate-100">
                <Image
                  src={selectedPokemon.image}
                  alt={selectedPokemon.name}
                  width={180}
                  height={180}
                  className="object-contain animate-float"
                  priority
                />
              </div>

              {/* Measurements */}
              <div className="grid grid-cols-2 gap-4 w-full mb-6">
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl flex items-center justify-center gap-3">
                  <ArrowUp className="text-pokemon-blue" size={20} />
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs text-slate-400 font-bold">키 (Height)</p>
                    <p className="font-extrabold text-sm md:text-base text-slate-800">{selectedPokemon.height}m</p>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl flex items-center justify-center gap-3">
                  <Scale className="text-pokemon-yellow-dark" size={20} />
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs text-slate-400 font-bold">몸무게 (Weight)</p>
                    <p className="font-extrabold text-sm md:text-base text-slate-800">{selectedPokemon.weight}kg</p>
                  </div>
                </div>
              </div>

              {/* Stats Section */}
              <div className="w-full">
                <h4 className="font-extrabold text-sm text-slate-700 border-b border-slate-100 pb-2 mb-4 flex items-center gap-1.5">
                  <Sparkles size={16} className="text-pokemon-yellow-dark fill-current" />
                  <span>기본 능력치 (Stats)</span>
                </h4>
                
                <div className="space-y-3">
                  {selectedPokemon.stats.map((stat) => {
                    const koreanStatName = STAT_NAMES[stat.name] || stat.name;
                    const color = STAT_COLORS[stat.name] || "bg-slate-500";
                    // Percent calculation for the progress bar (assume max stat is 160)
                    const percent = Math.min((stat.value / 160) * 100, 100);

                    return (
                      <div key={stat.name} className="grid grid-cols-12 items-center gap-3 text-xs md:text-sm">
                        <span className="col-span-3 text-slate-500 font-bold">{koreanStatName}</span>
                        <div className="col-span-7 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                          <div 
                            className={`h-full ${color} rounded-full transition-all duration-500`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-black text-slate-800">{stat.value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
