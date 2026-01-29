import React from 'react';

const Sidebar = () => {
  const gradeCategories = [
    { icon: 'auto_stories', text: '초등학생용', active: true },
    { icon: 'menu_book', text: '중학생용', active: false },
    { icon: 'school', text: '고등학생용', active: false }
  ];

  const purposeCategories = [
    { icon: 'translate', text: '영어 집중 학습' },
    { icon: 'code', text: '코딩/창의력' },
    { icon: 'draw', text: '필기/드로잉 전용' }
  ];

  const brands = ['Samsung Galaxy', 'Apple iPad', 'Lenovo Tab'];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white dark:bg-[#1a2130] border border-border-gray dark:border-gray-700 rounded-xl overflow-hidden sticky top-24">
        <div className="p-5 border-b border-border-gray dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <h2 className="font-bold text-lg">카테고리</h2>
        </div>
        <div className="p-2">
          {/* Grade Level */}
          <div className="mb-4">
            <p className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">학년별 PAD</p>
            <div className="space-y-1">
              {gradeCategories.map((category, index) => (
                <a
                  key={index}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    category.active
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                  href="#"
                >
                  <span className="material-symbols-outlined">{category.icon}</span>
                  <span className="text-sm">{category.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Purpose */}
          <div className="mb-4 border-t border-border-gray dark:border-gray-700 pt-4">
            <p className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">사용 목적별</p>
            <div className="space-y-1">
              {purposeCategories.map((category, index) => (
                <a
                  key={index}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  href="#"
                >
                  <span className="material-symbols-outlined">{category.icon}</span>
                  <span className="text-sm">{category.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="mb-4 border-t border-border-gray dark:border-gray-700 pt-4">
            <p className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">브랜드별</p>
            <div className="space-y-1">
              {brands.map((brand, index) => (
                <a
                  key={index}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  href="#"
                >
                  <span className="text-sm">{brand}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
