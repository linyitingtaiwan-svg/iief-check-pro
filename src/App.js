import React, { useState } from 'react';

/**
 * 💡 專業版部署說明（零依賴版）：
 * 1. 此版本已將所有圖示改為內嵌 SVG，不需要安裝 lucide-react。
 * 2. 內嵌 Tailwind CSS 樣式，確保在任何環境下橘色主題皆能正常顯示。
 * 3. 解決了 Vercel 部署時 "Module not found: Error: Can't resolve 'lucide-react'" 的問題。
 */

// 內嵌 SVG 圖示組件，取代外部依賴
const Icons = {
  Activity: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  ),
  ChevronLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
  ),
  CheckCircle2: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
  ),
  RotateCcw: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
  ),
  Stethoscope: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>
  ),
  AlertCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  ),
  Lightbulb: ({ size = 18 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
  )
};

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(Array(5).fill(null));
  const [showResult, setShowResult] = useState(false);

  // 注入全域樣式：確保橘色主題與佈局在所有平台一致
  const GlobalStyles = () => (
    <style>{`
      @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
      
      :root {
        --orange-50: #fff7ed;
        --orange-100: #ffedd5;
        --orange-200: #fed7aa;
        --orange-500: #f97316;
        --orange-600: #ea580c;
        --slate-50: #f8fafc;
        --slate-100: #f1f5f9;
        --slate-200: #e2e8f0;
        --slate-400: #94a3b8;
        --slate-500: #64748b;
        --slate-600: #475569;
        --slate-900: #0f172a;
      }

      .bg-orange-50 { background-color: var(--orange-50) !important; }
      .bg-orange-100 { background-color: var(--orange-100) !important; }
      .bg-orange-500 { background-color: var(--orange-500) !important; }
      .bg-orange-600 { background-color: var(--orange-600) !important; }
      .text-orange-500 { color: var(--orange-500) !important; }
      .text-orange-600 { color: var(--orange-600) !important; }
      .text-orange-700 { color: #c2410c !important; }
      .border-orange-100 { border-color: var(--orange-100) !important; }
      .border-orange-200 { border-color: var(--orange-200) !important; }
      .border-orange-50 { border-color: var(--orange-50) !important; }
      .border-orange-500 { border-color: var(--orange-500) !important; }
      .shadow-orange-200 { box-shadow: 0 10px 15px -3px rgba(249, 115, 22, 0.2) !important; }
      
      .bg-slate-50 { background-color: var(--slate-50) !important; }
      .bg-slate-100 { background-color: var(--slate-100) !important; }
      .text-slate-400 { color: var(--slate-400) !important; }
      .text-slate-500 { color: var(--slate-500) !important; }
      .text-slate-600 { color: var(--slate-600) !important; }
      .text-slate-900 { color: var(--slate-900) !important; }

      .progress-bar-animate { transition: width 0.5s ease-in-out; }
      svg { display: inline-block; vertical-align: middle; }
    `}</style>
  );

  const questions = [
    {
      id: 1,
      text: "在過去的六個月內，您對於勃起並維持勃起有多少信心？",
      options: [
        { label: "非常低", score: 1 },
        { label: "低", score: 2 },
        { label: "中等", score: 3 },
        { label: "高", score: 4 },
        { label: "非常高", score: 5 }
      ]
    },
    {
      id: 2,
      text: "在過去的六個月內，當您在性刺激下勃起時，有多少次硬度足以進入陰道？",
      options: [
        { label: "幾乎沒有或從未", score: 1 },
        { label: "少數幾次（少於一半時間）", score: 2 },
        { label: "有時候（約一半時間）", score: 3 },
        { label: "多數幾次（多於一半時間）", score: 4 },
        { label: "幾乎每次或每次", score: 5 }
      ]
    },
    {
      id: 3,
      text: "在過去的六個月內，性交過程中，您在進入後有多少次能維持勃起？",
      options: [
        { label: "幾乎沒有或從未", score: 1 },
        { label: "少數幾次（少於一半時間）", score: 2 },
        { label: "有時候（約一半時間）", score: 3 },
        { label: "多數幾次（多於一半時間）", score: 4 },
        { label: "幾乎每次或每次", score: 5 }
      ]
    },
    {
      id: 4,
      text: "在過去的六個月內，性交過程中，維持勃起直到性交完成有多少困難？",
      options: [
        { label: "極度困難", score: 1 },
        { label: "非常困難", score: 2 },
        { label: "困難", score: 3 },
        { label: "稍微困難", score: 4 },
        { label: "不困難", score: 5 }
      ]
    },
    {
      id: 5,
      text: "在過去的六個月內，嘗試性交時，您感到滿意的次數有多少？",
      options: [
        { label: "幾乎沒有或從未", score: 1 },
        { label: "少數幾次（少於一半時間）", score: 2 },
        { label: "有時候（約一半時間）", score: 3 },
        { label: "多數幾次（多於一半時間）", score: 4 },
        { label: "幾乎每次或每次", score: 5 }
      ]
    }
  ];

  const handleOptionSelect = (score) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = score;
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setShowResult(true);
    }
  };

  const calculateTotal = () => answers.reduce((a, b) => a + (b || 0), 0);

  const getDiagnosis = (total) => {
    if (total <= 7) return { 
      label: "嚴重勃起功能障礙", 
      color: "text-red-600", 
      bg: "bg-red-50", 
      border: "border-red-200",
      advice: "目前的狀況可能顯著影響您的生活品質。這往往與心血管、代謝或賀爾蒙因素有關。建議盡快預約門診，由醫師進行完整的血液檢查與超音波評估，找出核心病因並制定積極的治療計畫。"
    };
    if (total <= 11) return { 
      label: "中度勃起功能障礙", 
      color: "text-orange-700", 
      bg: "bg-orange-50", 
      border: "border-orange-200",
      advice: "您的數據顯示勃起功能已有明顯下降。除了調整生活型態（如戒菸、適度運動）外，第一線口服藥物通常能有良好的輔助效果。建議門診諮詢醫師，評估是否需要輔以體外震波治療來改善血管健康。"
    };
    if (total <= 16) return { 
      label: "輕度至中度勃起功能障礙", 
      color: "text-amber-600", 
      bg: "bg-amber-50", 
      border: "border-amber-200",
      advice: "您在性行為過程中可能感到不穩定。這通常是生理與心理壓力的綜合表現。建議維持規律作息並適量補充鋅與精胺酸。若持續發生建議尋求專科醫師協助，評估是否因微循環不良導致，並儘早介入治療。"
    };
    if (total <= 21) return { 
      label: "輕度勃起功能障礙", 
      color: "text-blue-600", 
      bg: "bg-blue-50", 
      border: "border-blue-200",
      advice: "目前的狀況多屬於暫時性或初期。通常與近期工作壓力、焦慮或體力下降有關。建議增加有氧運動（如跑步、游泳）並確保充足睡眠。若情況未改善，可諮詢醫師進行預防性的血管健康評估。"
    };
    return { 
      label: "勃起功能正常", 
      color: "text-green-600", 
      bg: "bg-green-50", 
      border: "border-green-200",
      advice: "恭喜！您的分數顯示功能相當優異。建議繼續保持健康的飲食、穩定的運動習慣，並維持良好的心理狀態，這是維護男性健康最長久的基石。定期健康檢查即可。"
    };
  };

  const resetQuiz = () => {
    setAnswers(Array(5).fill(null));
    setCurrentStep(0);
    setShowResult(false);
  };

  const totalScore = calculateTotal();
  const diagnosis = getDiagnosis(totalScore);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans text-slate-900">
      <GlobalStyles />
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-2xl shadow-lg mb-4">
            <Icons.Activity />
          </div>
          <h1 className="text-2xl font-black tracking-tight">IIEF-5 國際勃起功能指標</h1>
          <p className="text-slate-500 mt-2 text-sm font-medium tracking-wide uppercase tracking-widest">林醫師診所 · 專業自我檢測系統</p>
        </div>

        {!showResult ? (
          <div className="bg-white rounded-[32px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
            {/* Progress Bar */}
            <div className="h-2 bg-slate-100 w-full">
              <div 
                className="h-full bg-orange-500 progress-bar-animate" 
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="p-8 md:p-10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                  第 {currentStep + 1} 題 / 共 5 題
                </span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold mb-8 leading-snug text-slate-900">
                {questions[currentStep].text}
              </h2>

              <div className="space-y-3">
                {questions[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(option.score)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 group flex justify-between items-center ${
                      answers[currentStep] === option.score 
                      ? 'border-orange-500 bg-orange-50 text-orange-700' 
                      : 'border-slate-50 bg-slate-50 hover:border-orange-200 hover:bg-white text-slate-700'
                    }`}
                  >
                    <span className="font-bold">{option.label}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      answers[currentStep] === option.score ? 'border-orange-500 bg-orange-500' : 'border-slate-300 group-hover:border-orange-300'
                    }`}>
                      {answers[currentStep] === option.score && <Icons.CheckCircle2 />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between mt-10">
                <button 
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-1 font-bold text-sm transition-colors ${currentStep === 0 ? 'text-slate-300' : 'text-slate-400 hover:text-orange-500'}`}
                >
                  <Icons.ChevronLeft /> 上一題
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[32px] shadow-2xl shadow-slate-300 border border-slate-100 overflow-hidden">
            <div className={`p-10 text-center ${diagnosis.bg}`}>
              <p className="text-sm font-bold text-slate-500 mb-2">檢測完成 · 總得分</p>
              <div className="text-7xl font-black text-slate-900 mb-4">{totalScore}</div>
              <div className={`inline-block px-6 py-2 rounded-full border-2 font-black text-lg ${diagnosis.color} ${diagnosis.border} bg-white shadow-sm`}>
                {diagnosis.label}
              </div>
            </div>

            <div className="p-8 md:p-10">
              <div className="space-y-8">
                {/* 醫師建議區塊 */}
                <div className="relative p-6 rounded-3xl bg-orange-50 border border-orange-100 overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 text-orange-100 opacity-50">
                    <Icons.Lightbulb size={48} />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-orange-600 font-black mb-3 flex items-center gap-2">
                      <Icons.Lightbulb /> 醫師建議處理方式
                    </h4>
                    <p className="text-slate-700 text-[15px] leading-relaxed font-medium">
                      {diagnosis.advice}
                    </p>
                  </div>
                </div>

                {/* 注意事項 */}
                <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="text-slate-400 flex-shrink-0">
                    <Icons.AlertCircle />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed italic">
                    註：此工具僅為初步篩檢，不能取代醫師專業診斷。檢測結果可能受當日身心狀態影響。
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                    onClick={resetQuiz}
                    className="flex items-center justify-center gap-2 p-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    <Icons.RotateCcw /> 重新檢測
                  </button>
                  <button 
                    className="flex items-center justify-center gap-2 p-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all"
                  >
                    <Icons.Stethoscope /> 預約門診諮詢
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="text-center text-slate-400 text-[11px] mt-8 tracking-widest">
          © 2025 DR. LIN UROLOGY CLINIC · 專業醫療顧問
        </p>
      </div>
    </div>
  );
};

export default App;