import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#1a2130] border-t border-border-gray dark:border-gray-700 mt-20 py-12">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">school</span>
              <span className="text-xl font-bold text-[#0d121b] dark:text-white">EduMall</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              대한민국 No.1 교육용 스마트 기기 전문 몰.<br />
              검증된 교육 콘텐츠와 합리적인 가격의 기기를 만나보세요.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">고객센터</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>고객센터: 1588-XXXX</li>
              <li>운영시간: 09:00 ~ 18:00</li>
              <li>점심시간: 12:00 ~ 13:00</li>
              <li>(주말/공휴일 휴무)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">회사안내</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a className="hover:text-primary" href="#">회사소개</a></li>
              <li><a className="hover:text-primary" href="#">이용약관</a></li>
              <li><a className="hover:text-primary font-bold" href="#">개인정보처리방침</a></li>
              <li><a className="hover:text-primary" href="#">제휴문의</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">공식 앱 다운로드</h4>
            <div className="flex flex-col gap-2">
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs">
                <span className="material-symbols-outlined">shop</span>
                Google Play
              </button>
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs">
                <span className="material-symbols-outlined">ios</span>
                App Store
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-border-gray dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-gray-400">© 2024 EduMall Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="text-gray-400 hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></a>
            <a className="text-gray-400 hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">chat</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
