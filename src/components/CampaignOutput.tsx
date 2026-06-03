import React from 'react';
import { 
  Bot, Copy, Download, Type, AlignLeft, Tag, 
  PieChart, MousePointerClick, Megaphone, Sparkles 
} from 'lucide-react';

interface CampaignOutputProps {
  data: any;
  isGenerating: boolean;
}

const CampaignOutput: React.FC<CampaignOutputProps> = ({ data, isGenerating }) => {
  if (isGenerating) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 h-full min-h-[600px]">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-slate-200 rounded-lg w-1/3 mb-6"></div>
          
          <div className="space-y-4">
            <div className="h-6 bg-slate-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>
              <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>
              <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="h-6 bg-slate-200 rounded w-1/4"></div>
            <div className="h-20 bg-slate-100 rounded-xl border border-slate-200"></div>
            <div className="h-20 bg-slate-100 rounded-xl border border-slate-200"></div>
          </div>
          
          <div className="space-y-4">
            <div className="h-6 bg-slate-200 rounded w-1/4"></div>
            <div className="flex gap-2">
              <div className="h-8 bg-slate-200 rounded-full w-24"></div>
              <div className="h-8 bg-slate-200 rounded-full w-32"></div>
              <div className="h-8 bg-slate-200 rounded-full w-20"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center p-12 h-full min-h-[600px] text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <Bot className="w-10 h-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to Generate</h3>
        <p className="text-slate-500 max-w-sm">
          Fill out the campaign details on the left and click generate to create your AI-powered Google Ads campaign.
        </p>
      </div>
    );
  }

  // Handle both flat structures { exact: [...] } and nested { keywords: { exact: [...] } }
  const exactKeywords = data.exact || data.keywords?.exact;
  const phraseKeywords = data.phrase || data.keywords?.phrase;
  const broadKeywords = data.broad || data.keywords?.broad;
  const negativeKeywords = data.negatives || data.keywords?.negatives;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      <div className="bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-blue-600" /> Generated Campaign
          </h2>
          <p className="text-sm text-slate-500 mt-1">{data.name}</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Copy className="w-4 h-4 mr-2 text-slate-500" /> Copy
          </button>
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Download className="w-4 h-4 mr-2 text-slate-500" /> PDF
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">

        {/* Google Ads Match Types Structure (from n8n) */}
        {(exactKeywords || phraseKeywords || broadKeywords || negativeKeywords) && (
          <div className="space-y-8">
            {/* Broad Match */}
            {broadKeywords && broadKeywords.length > 0 && (
              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
                  <Tag className="w-4 h-4 mr-2 text-emerald-500" /> Broad Match Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(broadKeywords) ? broadKeywords : [broadKeywords]).map((kw: any, index: number) => {
                    const text = typeof kw === 'string' ? kw.trim() : JSON.stringify(kw);
                    if (!text) return null;
                    return (
                      <span key={index} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-sm font-medium">
                        {text}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Phrase Match */}
            {phraseKeywords && phraseKeywords.length > 0 && (
              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
                  <Tag className="w-4 h-4 mr-2 text-blue-500" /> Phrase Match Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(phraseKeywords) ? phraseKeywords : [phraseKeywords]).map((kw: any, index: number) => {
                    const text = typeof kw === 'string' ? kw.trim() : JSON.stringify(kw);
                    if (!text) return null;
                    return (
                      <span key={index} className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-sm font-medium">
                        {text}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Exact Match */}
            {exactKeywords && exactKeywords.length > 0 && (
              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
                  <Tag className="w-4 h-4 mr-2 text-purple-500" /> Exact Match Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(exactKeywords) ? exactKeywords : [exactKeywords]).map((kw: any, index: number) => {
                    const text = typeof kw === 'string' ? kw.trim() : JSON.stringify(kw);
                    if (!text) return null;
                    return (
                      <span key={index} className="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-100 rounded-full text-sm font-medium">
                        {text}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Negative Match */}
            {negativeKeywords && negativeKeywords.length > 0 && (
              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
                  <Tag className="w-4 h-4 mr-2 text-red-500" /> Negative Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(negativeKeywords) ? negativeKeywords : [negativeKeywords]).map((kw: any, index: number) => {
                    const text = typeof kw === 'string' ? kw.trim() : JSON.stringify(kw);
                    if (!text) return null;
                    return (
                      <span key={index} className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-100 rounded-full text-sm font-medium">
                        {text}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Headlines */}
        {data.headlines && data.headlines.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
              <Type className="w-4 h-4 mr-2 text-blue-500" /> Headlines
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(Array.isArray(data.headlines) ? data.headlines : [data.headlines]).map((headline: any, index: number) => {
                const text = typeof headline === 'string' ? headline : (headline?.text || headline?.headline || headline?.title || JSON.stringify(headline) || '');
                return (
                  <div key={index} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-blue-300 transition-colors relative group">
                    <div className="absolute top-0 right-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-xl">H{index + 1}</div>
                    <p className="text-slate-800 font-medium pt-2">{text}</p>
                    <p className="text-xs text-slate-400 mt-3">{text?.length || 0}/30 characters</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Descriptions */}
        {data.descriptions && data.descriptions.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
              <AlignLeft className="w-4 h-4 mr-2 text-blue-500" /> Descriptions
            </h3>
            <div className="space-y-3">
              {(Array.isArray(data.descriptions) ? data.descriptions : [data.descriptions]).map((desc: any, index: number) => {
                const text = typeof desc === 'string' ? desc : (desc?.text || desc?.description || desc?.content || JSON.stringify(desc) || '');
                return (
                  <div key={index} className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm relative">
                    <div className="absolute top-0 right-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-xl">D{index + 1}</div>
                    <p className="text-slate-700 leading-relaxed pt-2">{text}</p>
                    <p className="text-xs text-slate-400 mt-2">{text?.length || 0}/90 characters</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Original Target Keywords */}
        {data.keywords && data.keywords.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
              <Tag className="w-4 h-4 mr-2 text-blue-500" /> Target Keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {(Array.isArray(data.keywords) ? data.keywords : (typeof data.keywords === 'string' ? data.keywords.split(',') : [data.keywords])).map((kw: any, index: number) => {
                const text = typeof kw === 'string' ? kw.trim() : (kw?.keyword || kw?.text || JSON.stringify(kw) || '');
                if (!text) return null;
                return (
                  <span key={index} className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-sm font-medium">
                    {text}
                  </span>
                );
              })}
            </div>
          </section>
        )}

        {/* Budget Split and CTA */}
        {(data.budget || data.cta) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Budget */}
            {data.budget && (
              <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center mb-4">
                  <PieChart className="w-4 h-4 mr-2 text-blue-500" /> Budget Split
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Search Ads</span>
                      <span className="text-slate-500">{data.budget?.search || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${data.budget?.search || 0}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Performance Max</span>
                      <span className="text-slate-500">{data.budget?.pmax || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${data.budget?.pmax || 0}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Display Ads</span>
                      <span className="text-slate-500">{data.budget?.display || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${data.budget?.display || 0}%` }}></div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* CTA */}
            {data.cta && (
              <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-5 shadow-sm text-white flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
                <h3 className="text-sm font-bold text-blue-100 uppercase tracking-wider flex items-center mb-3 relative z-10">
                  <MousePointerClick className="w-4 h-4 mr-2" /> Suggested Call to Action
                </h3>
                <div className="bg-white/10 border border-white/20 rounded-lg p-4 backdrop-blur-sm relative z-10">
                  <p className="text-xl font-bold text-center">"{data.cta || 'Click Here'}"</p>
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignOutput;
