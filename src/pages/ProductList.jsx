import React from 'react';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  const products = [
    {
      id: 1,
      name: 'iPad Air (5세대) 256GB 실버',
      description: 'M1 칩 탑재, 저학년부터 고학년까지 사용 가능',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJOI544tBMnIZEYESf6ZZOahsEl9S-LYpg7OFZVSfdVU36sPlX2o_m-jdJtxtMih2CC-VPXE2zJFO0uVkWB8TwONQ6vBQ3PEhAZXCZ3W0mNFCWxLHs6Yf3laiDzidCS0JNJTwb8OzCzixOD_EzJ7kATmIXgI6jlgY-FZdzWZe4oECkSA6NiRcUQtjY2rxKWIScHatEhy2teRfbK80cj83Pbh9Re-mEhbH4FDWPQmoeoKU243kKpRgkPisaY4-z1FMuYkHCkySvHyI',
      price: 901000,
      originalPrice: 1069000,
      discount: 16,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' },
        { text: '베스트', color: 'text-orange-600 bg-orange-50' }
      ],
      overlayBadges: [
        { text: 'BEST', color: 'bg-primary', uppercase: true },
        { text: 'NEW', color: 'bg-secondary-red', uppercase: false }
      ]
    },
    {
      id: 2,
      name: 'Galaxy Tab S8 FE 128GB 학습 특화 패키지',
      description: 'S펜 포함, 교과서 PDF 필기 최적화 모델',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLydJOq35hqmpV21sDyg_a4gwYyKLJb4HKxBg5pnotnZNxi3WghP0iZnVzINDPKG9dItfaa1IvGCM0YY7Q-egFSf5x2oZzmdGrQIt-T2P3tLUc4MsHpxyzyvIcv7v_pOoWeE3nKO63cypEl-mMbEPxFeWVHsyQ7CrbO95f2TGBc1cqV0XKb8U_Ak_afUfBmSBU76UVgBckPkoNgvH22PKiI1a9PgDk0WZOgeeNVydVXuGePmivYabMeFOioqViWVWoTEn_JURbdIQ',
      price: 590500,
      originalPrice: 650000,
      discount: 9,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' }
      ],
      overlayBadges: [
        { text: 'HOT', color: 'bg-orange-500', uppercase: true }
      ]
    },
    {
      id: 3,
      name: 'Lenovo Tab P12 256GB 코딩 학습 패드',
      description: '블록 코딩부터 파이썬까지 지원, 크롬북 대체',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrgY4n9u47UUcSgFbqtF301KwEeOnq3ft2III2Qef0InMr5AKME7a_OjJklEhuPVh9S0FuXfcuKxWiKKLvvvMW803e8e-MxTcW1JoN3kK-XpHHL77hVJnC1O_A6cSxnd7bf4Wptjy3mW466Og9iaIK6M2aKFmTBFfgpDbivKeQ6LEXtQBWjaCzvOM5VIkmmwe7OthCCLxStv_DA7eTO-Q4lh377uFDHXdWwXecFeH2KM_-QgOPwzYjh_FL1AsQa8jMEyKEistofpI',
      price: 630000,
      originalPrice: 780000,
      discount: 19,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' }
      ],
      overlayBadges: [
        { text: 'MD 추천', color: 'bg-green-500', uppercase: true }
      ]
    },
    {
      id: 4,
      name: 'Galaxy Tab S9 Ultra 프리미엄 인강 패키지',
      description: '14.6인치 대화면 + 메가스터디/대성마이맥 수강 최적화',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGGDDcJgitZxB2-1ceLhyJPs-bLhI9DANvph0m8Av6XBlrEw-K-wIprCcq8hxCtWw8q41Y40UW4qoTJcPqrCGLSLzj0Dttpwreg0nIz3-HVJT_y88rl2r6YaEd6glkYfHPHCHcYV2uAN3jALRGQVN1g9_1AzAmp-zHPhJ21UnR8Egvo1cUnREFdpOL3MYpwdqGsP_fACRaS4IDS_F0m8u1ufnvKwM6imo5aZLS0MQ5oHO2RJr7qwUvMj-MkunFgLGm58NRR3npzqc',
      price: 1431000,
      originalPrice: 1590000,
      discount: 10,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' }
      ]
    },
    {
      id: 5,
      name: 'Galaxy Tab A9+ 라이트 스터디 64GB',
      description: '기초 학력 증진 가성비 패드 + 전용 케이스',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBscNTYIskkZ29mVJ_eeNPqil29919E58RDPS2jbo-9seBVFqPA22qOTzhmZyl1iiCJa07pCgDGdm2cP-olWx7_u-cq9KqV46-GyRPtDA_-ntJDwvQtsbWKOmn__LPDBsKc2j8eaFBLYcQP2hqm1g3tQ7Dig09KOV_94nvY6mKlNgToZ5swqUYK4FW2Y1H345gwoVAn64qvlO_m5Pd2t6Zx3BS-yc6xGwPVOttCSJJmVCV2opcEYRk79tMsytMcjK1RMNL4DvIsW_k',
      price: 208000,
      originalPrice: 320000,
      discount: 35,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' },
        { text: '한정수량', color: 'text-emerald-600 bg-emerald-50' }
      ]
    },
    {
      id: 6,
      name: 'iPad (10세대) 64GB 컬러풀 스쿨팩',
      description: '4가지 컬러 선택 가능 + 초등 창의력 교육권',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbcA6Owr_1159uX4xlYOinvDDdp92IDxwh6bVPqAmprript2jpVAHTEndGN77V0JdYSnIv4o-eTVTDH9bcZW9eowPYMhePuE83DD41_rzsCqivmHLdP4VOZ-RxNu-Frn4IqRz61Lu_Pbar_BIfmJF6QBkrzXc0OKiW2eeyvkKJoYB6ToPgC6PiT13eXPfGspet41Kfs6k3rhAmB9MM-zIle9dlSqrBqHaVVEw4h1XK_7tb4uotOUI2bTihE3a7hzoDIaA99ZllPgw',
      price: 597500,
      originalPrice: 679000,
      discount: 12,
      badges: [
        { text: '무료배송', color: 'text-primary bg-primary/10' }
      ]
    }
  ];

  return (
    <main className="max-w-[1280px] mx-auto px-4 py-8">
      {/* Breadcrumbs & Heading */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <a className="hover:underline" href="#">홈</a>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-gray-900 dark:text-gray-300 font-medium">학습용 스마트 패드</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0d121b] dark:text-white mb-2">학습용 스마트 패드 전용몰</h1>
            <p className="text-gray-500 dark:text-gray-400">
              아이의 성장을 돕는 최적의 학습 환경, 스마트 패드와 프리미엄 교육 콘텐츠를 만나보세요.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 border border-border-gray dark:border-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium bg-white dark:bg-[#1a2130]">
              인기순 <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar Navigation */}
        <Sidebar />

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-1">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-gray dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">3</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">4</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">5</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-gray dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductList;
