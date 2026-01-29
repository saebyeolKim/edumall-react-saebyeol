import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#1a2130] border-b border-border-gray dark:border-gray-700">
      <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-primary">
              <span className="material-symbols-outlined text-3xl">school</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0d121b] dark:text-white">EduMall</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-semibold text-primary">초등학습</Link>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">중등학습</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">고등학습</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">브랜드관</a>
          </nav>
        </div>
        <div className="flex items-center gap-4 flex-1 justify-end max-w-xl">
          <div className="relative w-full max-w-xs">
            <input
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-lg py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-primary/50"
              placeholder="교육용 패드 검색..."
              type="text"
            />
            <span className="material-symbols-outlined absolute right-3 top-2 text-gray-400">search</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg relative">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary-red rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
