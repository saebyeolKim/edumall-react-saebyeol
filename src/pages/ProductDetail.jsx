import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = {
    name: 'Smart Edu Pad Gen 3 (128GB/WiFi)',
    description: 'AI 기반 맞춤 학습 최적화 모델, 펜슬 포함 패키지',
    price: 498000,
    originalPrice: 664000,
    discount: 25,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_6nvlYAm5RYOSdvv8lIQZWjkhx_7vUIMjg9mdIitBGDbsvVTRdu5l89IEV6NKvUg85cXd-pK0EEy5Zn_rD1MdcIZx-4dXx-LNs1g8d9rPF5c1ykkyimektHSqoellWxJa1It8pUtI1J5MrNc1K2b0UXrjCbXlO3Yth8WiaTDjihkkpDWEs_bV51O9_FOZXRarG4wyq16qjGKVK4cLvDN4ZLuvBJRKZNUzZVYLkVY9IBVZpGiyuoQcv1meTuMBHBqWV5PHfRJ3zsY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoX39FvY1YHoHNEVH3siJug5v16szKjXgW2YoZldV7e6gpK8VpYdHT39MCZfL52npNtmuHflA4qU5PV4kq0uJYBhXqQCIq2V40n1ITZVJDncmHt_8IQgn4vqGobPNEgr81pd0O5ebcVbmI9en9ZkqzN4MbjTM3CWHd0DWQIOlQ_0aQ7e_QKllZISeimrECXBVtDpdDNOSyoYZnB1CkGNxEM6DDkNgS4VBlIeIb9dE2SkoO1UAX-WYsbo77uCjTf1bLEBQR5AkfHCA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVOkiaJWrWjNOloujtOB3zcuMPuigMTG6p5fQxEWffAw9maRCvduwAduViJTe6uhxU8tjNC4mtkV0wLLOKRjym0OLMe0ktGWqKZW0q2ytPGqx3TxAd08DoyHvG-molu0IkjkFjnCYb_Ws11y-eT_nO-qIeTNv9f-x0Rld5NgNdi56N8Rc9bD1UMFvKHlcK35knfQ9vW_COgoUVf-v_hRVjkFJox23hoKLcs2pj9TUyQBuRFZTgPbkM-OqWqswcefz1PnekIrI8lvg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwGxJJcXsH7IzNUiUm31EGH8gDdsSANODPFhJIgvr_-Ph1u_FDQ24gizXNrrAkbAf3u4h8z4uSbNpPkmEMDfnvDxjrgnyRtfU-f8RSaTsiQ0mNEczBnKeJtDjOAsdGYwbfY-W6WKM9RoMHFuf-rfJu_xE0abQVMiBDfajBpJRy9MaaL_KyDtY1gBb-LYD51C--IBLuatbqKsZLYwqz7TeQfSdMsmMOG5DiRTAXtNQ2ABfPzb5XJ267kqTzBHNJAJTx-uE5bLJC-ro'
    ],
    specs: [
      { icon: 'settings_input_component', label: 'RAM', value: '8GB LPDDR5' },
      { icon: 'storage', label: 'Storage', value: '128GB UFS 3.1' },
      { icon: 'screenshot', label: 'Display', value: '11" 2K Liquid' },
      { icon: 'developer_mode', label: 'OS', value: 'EduOS (Android 14)' }
    ],
    apps: [
      { icon: 'functions', name: '스마트 수학 마스터', desc: '초중등 전과정 수학 문제집 탑재', premium: true, color: 'blue' },
      { icon: 'translate', name: 'AI 스피킹 영어', desc: '원어민 발음 교정 및 회화 코칭', premium: true, color: 'orange' },
      { icon: 'code', name: '플레이 코딩 어드벤처', desc: '블록 코딩 기초부터 파이썬까지', premium: false, color: 'purple' }
    ]
  };

  return (
    <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 text-sm text-[#4c669a] dark:text-gray-400 font-medium">
        <a className="hover:text-primary" href="/">홈</a>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <a className="hover:text-primary" href="/">교육 기기</a>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-[#0d121b] dark:text-white">태블릿 패드</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left: Product Image */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center border border-gray-100 dark:border-gray-800 shadow-sm relative group">
            <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              New Arrival
            </div>
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-full object-contain p-8"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, index) => (
              <div
                key={index}
                className={`aspect-square rounded-lg border-2 bg-cover bg-center cursor-pointer ${
                  selectedImage === index ? 'border-primary' : 'border-gray-200 dark:border-gray-800 opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundImage: `url(${img})` }}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          <div className="mb-2">
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold text-primary bg-primary/10 rounded uppercase">
              Certified Educational Device
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#0d121b] dark:text-white leading-tight mb-2">
            {product.name}
          </h1>
          <p className="text-[#4c669a] dark:text-gray-400 text-lg mb-6">{product.description}</p>
          
          <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl mb-6 border border-gray-100 dark:border-gray-800">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-3xl font-bold text-red-500">{product.discount}%</span>
              <span className="text-3xl font-bold dark:text-white">{product.price.toLocaleString()}원</span>
              <span className="text-[#4c669a] dark:text-gray-500 line-through text-lg">
                {product.originalPrice.toLocaleString()}원
              </span>
            </div>
            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
              <span className="material-symbols-outlined text-sm">local_shipping</span>
              <span>내일 도착 보장 (오늘 18시 전 결제 시)</span>
            </div>
          </div>

          {/* Benefit Summary */}
          <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl mb-8 space-y-3">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">verified</span>
              <div>
                <p className="font-bold text-sm">전국 5,000개 학교 연동 AI 튜터</p>
                <p className="text-xs text-[#4c669a] dark:text-gray-400">학생 수준에 맞춘 실시간 문제 풀이 가이드 제공</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">security</span>
              <div>
                <p className="font-bold text-sm">안심 유해 콘텐츠 차단</p>
                <p className="text-xs text-[#4c669a] dark:text-gray-400">학습 외 앱 사용 차단 및 사용 시간 제한 관리</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-auto">
            <button className="flex-1 h-14 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">shopping_cart</span>
              장바구니
            </button>
            <button className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">local_mall</span>
              바로 구매
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200 dark:border-gray-800">
          <div className="flex gap-8">
            <button className="py-4 text-[#0d121b] dark:text-white font-bold border-b-2 border-primary">상세 정보</button>
            <button className="py-4 text-[#4c669a] dark:text-gray-400 font-medium hover:text-primary transition-colors">제품 사양</button>
            <button className="py-4 text-[#4c669a] dark:text-gray-400 font-medium hover:text-primary transition-colors">교육 커리큘럼</button>
            <button className="py-4 text-[#4c669a] dark:text-gray-400 font-medium hover:text-primary transition-colors">리뷰 (1,245)</button>
          </div>
        </div>
      </div>

      {/* Technical Specifications Grid */}
      <section className="mb-16">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">memory</span>
          주요 테크 사양
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {product.specs.map((spec, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 text-center flex flex-col items-center">
              <span className="material-symbols-outlined text-3xl text-primary mb-3">{spec.icon}</span>
              <p className="text-xs text-[#4c669a] dark:text-gray-400 mb-1">{spec.label}</p>
              <p className="font-bold text-lg">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Ecosystem & Grade Levels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Included Apps */}
        <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">apps</span>
            기본 탑재 학습 도구
          </h3>
          <div className="space-y-4">
            {product.apps.map((app, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-${app.color}-100 dark:bg-${app.color}-900/30 rounded-lg flex items-center justify-center text-${app.color}-600`}>
                  <span className="material-symbols-outlined">{app.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">{app.name}</p>
                  <p className="text-xs text-[#4c669a] dark:text-gray-400">{app.desc}</p>
                </div>
                <span className={`px-2 py-1 ${app.premium ? 'bg-green-100 text-green-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'} text-[10px] font-bold rounded`}>
                  {app.premium ? 'PREMIUM' : 'FREE'}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Grade Levels & Warranty */}
        <div className="space-y-8">
          <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">groups</span>
              추천 권장 학년
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-6 py-2 bg-primary text-white font-bold rounded-full text-sm">초등 (3~6학년)</span>
              <span className="px-6 py-2 bg-primary text-white font-bold rounded-full text-sm">중등 전학년</span>
              <span className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-[#4c669a] dark:text-gray-400 font-bold rounded-full text-sm">고등 기초</span>
            </div>
            <p className="mt-4 text-xs text-[#4c669a] dark:text-gray-400">
              본 기기는 초중등 필수 교육과정에 최적화된 하드웨어 사양을 갖추고 있습니다.
            </p>
          </section>
          
          <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">workspace_premium</span>
              공식 워런티 및 A/S
            </h3>
            <div className="flex items-center gap-4">
              <div className="text-center border-r border-gray-100 dark:border-gray-800 pr-6">
                <p className="text-2xl font-bold text-primary">1년</p>
                <p className="text-xs text-[#4c669a]">무상 보증</p>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">전국 50개 공식 서비스 센터</p>
                <p className="text-xs text-[#4c669a] dark:text-gray-400">방문 수리 및 택배 수리 서비스 지원</p>
                <a className="text-xs text-primary font-bold mt-1 inline-block underline underline-offset-2" href="#">
                  가까운 센터 찾기
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
