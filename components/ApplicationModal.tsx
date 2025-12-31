import React, { useState } from 'react';
import { UserApplication } from '../types';
import { X, CheckCircle, Loader2 } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<UserApplication>({
    name: '',
    contact: '',
    industry: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-dark-card border border-gray-700 w-full max-w-md rounded-2xl p-6 shadow-2xl transform transition-all scale-100">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="flex justify-center mb-4">
              <CheckCircle size={64} className="text-brand-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">신청 완료!</h3>
            <p className="text-gray-400 mb-6">
              성공적으로 접수되었습니다.<br/>
              담당자가 24시간 이내로 연락드릴 예정입니다.
            </p>
            <button 
              onClick={onClose}
              className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-6 rounded-xl transition-all"
            >
              닫기
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-1">1기 크루 신청하기</h2>
            <p className="text-sm text-gray-400 mb-6">마감이 얼마 남지 않았습니다. 지금 바로 도전하세요.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">이름</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="홍길동"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">연락처</label>
                <input
                  type="tel"
                  name="contact"
                  required
                  value={formData.contact}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="010-1234-5678"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">관심 분야 (카테고리)</label>
                <select
                  name="industry"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="" disabled>선택해주세요</option>
                  <option value="beauty">뷰티/패션</option>
                  <option value="tech">테크/IT</option>
                  <option value="vlog">일상/브이로그</option>
                  <option value="edu">지식/교육</option>
                  <option value="food">요리/먹방</option>
                  <option value="game">게임</option>
                  <option value="other">기타</option>
                </select>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-brand-600 to-teal-500 hover:from-brand-500 hover:to-teal-400 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-brand-500/20 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" /> 처리중...
                    </>
                  ) : (
                    '지금 70% 할인받고 신청하기'
                  )}
                </button>
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">
                개인정보는 상담 목적으로만 활용됩니다.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplicationModal;