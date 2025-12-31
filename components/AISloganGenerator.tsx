import React, { useState } from 'react';
import { generateBrandingSlogans } from '../services/geminiService';
import { BrandingIdea } from '../types';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';

const AISloganGenerator: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [slogans, setSlogans] = useState<BrandingIdea[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!industry) return;
    setLoading(true);
    const results = await generateBrandingSlogans(industry);
    setSlogans(results);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass rounded-2xl p-8 my-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3 opacity-20 pointer-events-none">
        <Sparkles size={120} className="text-brand-500" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-brand-500/20 rounded-lg">
            <Sparkles className="text-brand-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">AI 브랜딩 슬로건 생성기</h3>
        </div>
        
        <p className="text-gray-300 mb-6">
          어떤 컨셉으로 시작해야 할지 막막하신가요? Gemini AI가 여러분의 분야에 딱 맞는 채널명과 슬로건을 제안해드립니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input 
            type="text" 
            placeholder="예: 홈카페, 헬스, 자기계발" 
            className="flex-1 bg-black/40 border border-gray-600 rounded-xl px-5 py-3 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button 
            onClick={handleGenerate}
            disabled={loading || !industry}
            className="bg-white text-brand-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 min-w-[140px]"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={18} /> 생성하기</>}
          </button>
        </div>

        {slogans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
            {slogans.map((idea, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition-colors">
                <h4 className="text-xl font-bold text-brand-300 mb-2">"{idea.slogan}"</h4>
                <p className="text-sm text-gray-400">{idea.reasoning}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AISloganGenerator;