/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { analyzeText, AnalysisResult } from "./lib/gemini";

export default function App() {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const readingTime = Math.ceil(wordCount / 200) + "с";

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await analyzeText(text);
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Сталася помилка під час аналізу.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8 flex flex-col font-sans text-slate-900 border-8 border-slate-200 transition-all">
      <div className="max-w-6xl mx-auto w-full flex flex-col flex-1 gap-6">
        
        {/* Header Section */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2 lg:mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
              S
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                Sentimentalist <span className="text-blue-600">AI</span>
              </h1>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Інтелектуальний аналіз комунікації
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-full flex items-center gap-2 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-medium text-slate-600 italic">Gemini Pro Connected</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 mt-2">
          
          {/* Left Panel: Input Section */}
          <section className="lg:col-span-5 flex flex-col gap-4 h-full">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col flex-1 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">Введення тексту</h2>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-mono">МАКС. 2000 СИМВОЛІВ</span>
              </div>
              <textarea
                className="flex-1 w-full min-h-[200px] p-4 bg-slate-50 border border-slate-100 rounded-xl resize-none text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm leading-relaxed"
                placeholder="Вставте ваш текст сюди для аналізу..."
                maxLength={2000}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Символів</p>
                  <p className="text-lg font-bold text-slate-700">{charCount}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Слів</p>
                  <p className="text-lg font-bold text-slate-700">{wordCount}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Час чит.</p>
                  <p className="text-lg font-bold text-slate-700">{Math.ceil(wordCount / 200)}хв</p>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-medium border border-red-100">
                  {error}
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !text.trim()}
                className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm tracking-wide shadow-sm transition-colors uppercase"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Аналізується...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 shrink-0" />
                    Проаналізувати
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Right Panel: Results Bento Grid */}
          <section className="lg:col-span-7 h-full flex flex-col">
            {!result ? (
              <div className="flex-1 bg-white/50 border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-slate-400 p-8 text-center min-h-[400px]">
                <div className="w-16 h-16 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <Send className="w-6 h-6 text-slate-300" />
                </div>
                <p className="text-sm font-medium">Введіть текст та натисніть "Проаналізувати",<br/>щоб побачити детальний розбір.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 lg:grid-rows-6 gap-4 h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Emotion & Tone Card */}
                <div className="lg:row-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Емоція та Тон</h3>
                  <div className="space-y-3 mt-4 lg:mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">Емоція:</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight ${
                        result.emotion === 'позитивна' ? 'bg-green-100 text-green-600' :
                        result.emotion === 'негативна' ? 'bg-red-100 text-red-600' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {result.emotion}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">Тон:</span>
                      <span className="px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-xs font-bold uppercase tracking-tight">
                        {result.tone.substring(0, 15)}{result.tone.length > 15 ? '...' : ''}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Intensity Meter Card */}
                <div className="lg:row-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 lg:mb-0">Інтенсивність</h3>
                  <div className="mt-auto">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-3xl font-black text-slate-800">{result.intensity}</span>
                      <span className="text-xs font-bold text-slate-400">/ 10.0</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          result.intensity > 7 ? 'bg-gradient-to-r from-amber-400 to-red-500' :
                          result.intensity > 4 ? 'bg-gradient-to-r from-blue-400 to-amber-400' :
                          'bg-gradient-to-r from-green-400 to-blue-400'
                        } transition-all duration-1000`}
                        style={{ width: `${(result.intensity / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Risk Radar Card */}
                <div className="lg:row-span-2 sm:col-span-1 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Радар Ризиків</h3>
                  {result.risks.length > 0 ? (
                    <ul className="space-y-2 overflow-y-auto max-h-[80px] lg:max-h-[120px] pr-2 custom-scrollbar">
                      {result.risks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                          <span className="text-xs text-slate-700 font-medium leading-relaxed">{risk}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                      <span className="text-xs text-slate-500 font-medium">Ризиків не виявлено</span>
                    </div>
                  )}
                </div>

                {/* Summary Card */}
                <div className="lg:row-span-2 sm:col-span-1 bg-blue-50/50 rounded-2xl border border-blue-100 p-5 shadow-sm flex flex-col">
                  <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">Висновок ШІ</h3>
                  <p className="text-xs leading-relaxed text-blue-900 font-medium italic overflow-y-auto max-h-[120px] pr-2">
                    "{result.reason}"
                  </p>
                </div>

                {/* Polished Text Card */}
                <div className="lg:row-span-2 sm:col-span-2 bg-slate-900 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col group min-h-[180px]">
                  <div className="absolute top-0 right-0 p-4 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => navigator.clipboard.writeText(result.improved_text)}
                      className="px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-[10px] font-bold hover:bg-slate-700 hover:text-white transition-colors uppercase"
                    >
                      Копіювати
                    </button>
                  </div>
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Покращена версія</h3>
                  <div className="text-sm text-slate-200 leading-relaxed overflow-y-auto flex-1 pr-2 pb-2">
                    {result.improved_text}
                  </div>
                  {result.recommendations.length > 0 && (
                    <div className="mt-auto pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                      {result.recommendations.map((rec, i) => i < 2 ? (
                        <span key={i} className="text-[9px] px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full font-bold uppercase tracking-tighter truncate max-w-[250px]" title={rec}>
                          {rec}
                        </span>
                      ) : null)}
                      {result.recommendations.length > 2 && (
                         <span className="text-[9px] px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full font-bold uppercase tracking-tighter">
                          +{result.recommendations.length - 2}
                         </span>
                      )}
                    </div>
                  )}
                </div>

              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-4 lg:mt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] text-slate-400 font-medium">
          <p>© 2026 Sentimentalist Engine v2.4</p>
          <div className="flex gap-4 sm:gap-6">
            <span>МОВА: УКРАЇНСЬКА</span>
            <span>СИСТЕМНИЙ СТАТУС: ОПТИМАЛЬНО</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
