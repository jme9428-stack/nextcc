import React, { useState } from 'react';
import { User, CheckCircle2, TrendingUp, Users, ArrowRight, Star } from 'lucide-react';
import Countdown from './components/Countdown';
import ApplicationModal from './components/ApplicationModal';
import AISloganGenerator from './components/AISloganGenerator';
import { CurriculumItem } from './types';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const curriculum: CurriculumItem[] = [
    { week: 1, title: '퍼스널 브랜딩의 정석', description: '나만의 색깔 찾기 및 시장 분석' },
    { week: 2, title: '킬러 콘텐츠 기획', description: '터지는 콘텐츠 공식과 알고리즘 이해' },
    { week: 3, title: '촬영 및 편집 마스터', description: '스마트폰 하나로 고퀄리티 영상 만들기' },
    { week: 4, title: '채널 성장 및 수익화', description: '팬덤 구축과 비즈니스 모델 설계' },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 overflow-x-hidden selection:bg-brand-500 selection:text-white">
      <ApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Hero Section with Spline Background */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
        {/* Spline Iframe Background */}
        <div className="absolute inset-0 z-0">
          <iframe 
            src='https://my.spline.design/100followers-hjAj6f0Q4Z7rMukbgdLZfQWi/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            className="w-full h-full pointer-events-auto"
            title="Spline 3D"
          ></iframe>
          {/* Overlay gradient to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-transparent to-dark-bg pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 font-medium text-sm animate-pulse-slow backdrop-blur-md">
            🚀 1기 크루 모집 중 | 선착순 마감 임박
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight drop-shadow-2xl">
            당신의 영향력을<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-teal-200">
              세상에 증명하세요
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto drop-shadow-md">
            평범한 일상을 특별한 브랜드로. 1인 크리에이터 데뷔부터 브랜딩까지,
            단 4주 만에 완성하는 올인원 솔루션.
          </p>

          <div className="glass rounded-3xl p-8 mb-12 max-w-3xl mx-auto border-brand-500/30 shadow-[0_0_50px_rgba(20,184,166,0.15)]">
            <h3 className="text-xl font-bold mb-4 text-brand-200">⏳ 1기 모집 마감까지 남은 시간</h3>
            <Countdown />
          </div>

          <div className="flex flex-col items-center gap-6">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group relative px-8 py-5 bg-white text-dark-bg font-black text-xl rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                지금 신청하고 데뷔하기 <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            
            <div className="glass px-6 py-3 rounded-xl flex items-center gap-4 border-brand-500/20">
              <div className="text-gray-400 line-through decoration-red-500 decoration-2">150,000원</div>
              <div className="flex items-center gap-2">
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">70% OFF</span>
                <span className="text-2xl font-bold text-white">45,000원</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">* 1기 한정 특가입니다.</p>
          </div>
        </div>
      </section>

      {/* AI Feature Section */}
      <section className="py-20 px-4 bg-dark-bg relative">
        <AISloganGenerator />
      </section>

      {/* Curriculum Section */}
      <section className="py-24 px-4 bg-dark-card relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-brand-500">4주 완성</span> 커리큘럼
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {curriculum.map((item) => (
              <div key={item.week} className="bg-dark-bg p-8 rounded-2xl border border-gray-800 hover:border-brand-500/50 transition-all hover:-translate-y-2 group">
                <div className="w-12 h-12 bg-brand-900/50 rounded-xl flex items-center justify-center text-brand-400 font-bold text-xl mb-6 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  {item.week}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 px-4 bg-dark-bg">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3 aspect-square relative group">
              <div className="absolute inset-0 bg-brand-500 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform opacity-20"></div>
              <img 
                src="https://picsum.photos/400/400" 
                alt="Founder" 
                className="w-full h-full object-cover rounded-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            
            <div className="w-full md:w-2/3">
              <div className="inline-block px-3 py-1 bg-brand-900/30 text-brand-400 rounded-lg text-sm font-bold mb-4">
                FOUNDER
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                "누구나 자신만의 무대를<br/>가질 자격이 있습니다."
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                안녕하세요, 크리에이터 런칭 디렉터 <b>김이안</b>입니다.<br/><br/>
                저 또한 평범한 직장인에서 시작해 50만 구독자를 보유한 크리에이터가 되기까지
                수많은 시행착오를 겪었습니다. 그 과정에서 얻은 노하우와 인사이트를
                오직 1기 여러분에게만 아낌없이 공개합니다.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-400 bg-black/20 px-4 py-2 rounded-full">
                  <Star size={16} className="text-yellow-500" /> 구독자 50만 달성
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 bg-black/20 px-4 py-2 rounded-full">
                  <Users size={16} className="text-blue-500" /> 수강생 2,000명 배출
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 bg-black/20 px-4 py-2 rounded-full">
                  <TrendingUp size={16} className="text-red-500" /> 총 조회수 1억 뷰
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">지금이 아니면<br/>이 가격은 다시 오지 않습니다.</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-lg shadow-brand-500/30 transition-all hover:scale-105"
        >
          마지막 기회 잡기 (잔여 3자리)
        </button>
      </section>

      <footer className="py-8 text-center text-gray-600 border-t border-gray-800 text-sm">
        <p>© 2024 Creator Launchpad. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;