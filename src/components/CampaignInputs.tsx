import React, { useState } from 'react';
import { Target, Users, IndianRupee, MapPin, Package, Link as LinkIcon, Sparkles } from 'lucide-react';

interface CampaignInputsProps {
  onGenerate: (data: any) => void;
  isGenerating: boolean;
}

const CampaignInputs: React.FC<CampaignInputsProps> = ({ onGenerate, isGenerating }) => {
  const [formData, setFormData] = useState({
    'Business Goal': 'Leads',
    'Target Audience Description': '',
    'Monthly Budget': '',
    'Target Location': '',
    'Product or Service to Advertise': '',
    'Landing Page URL': ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Business Goal */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <Target className="w-4 h-4 mr-1.5 text-blue-500" /> Business Goal
        </label>
        <div className="relative">
          <select
            name="Business Goal"
            value={formData['Business Goal']}
            onChange={handleChange}
            className="w-full appearance-none bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 shadow-sm transition-all outline-none"
          >
            <option value="Leads">Leads</option>
            <option value="Calls">Calls</option>
            <option value="Traffic">Traffic</option>
            <option value="Sales">Sales</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>

      {/* Target Audience */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <Users className="w-4 h-4 mr-1.5 text-blue-500" /> Target Audience Description
        </label>
        <textarea
          name="Target Audience Description"
          value={formData['Target Audience Description']}
          onChange={handleChange}
          rows={3}
          className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 shadow-sm transition-all outline-none resize-none"
          placeholder="Describe your target audience..."
        />
      </div>

      {/* Monthly Budget */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <IndianRupee className="w-4 h-4 mr-1.5 text-blue-500" /> Monthly Budget
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-slate-500 font-medium">₹</span>
          </div>
          <input
            type="number"
            name="Monthly Budget"
            value={formData['Monthly Budget']}
            onChange={handleChange}
            className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 pl-8 shadow-sm transition-all outline-none"
            placeholder="Enter monthly budget"
          />
        </div>
      </div>

      {/* Target Location */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <MapPin className="w-4 h-4 mr-1.5 text-blue-500" /> Target Location
        </label>
        <input
          type="text"
          name="Target Location"
          value={formData['Target Location']}
          onChange={handleChange}
          className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 shadow-sm transition-all outline-none"
          placeholder="e.g. Pune, Maharashtra"
        />
      </div>

      {/* Product or Service */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <Package className="w-4 h-4 mr-1.5 text-blue-500" /> Product or Service to Advertise
        </label>
        <input
          type="text"
          name="Product or Service to Advertise"
          value={formData['Product or Service to Advertise']}
          onChange={handleChange}
          className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 shadow-sm transition-all outline-none"
          placeholder="e.g. AI Automation Services"
        />
      </div>

      {/* Landing Page URL */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 flex items-center">
          <LinkIcon className="w-4 h-4 mr-1.5 text-blue-500" /> Landing Page URL
        </label>
        <input
          type="url"
          name="Landing Page URL"
          value={formData['Landing Page URL']}
          onChange={handleChange}
          className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 shadow-sm transition-all outline-none"
          placeholder="https://yourwebsite.com"
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-white font-medium text-base bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 focus:outline-none transition-all shadow-lg shadow-blue-600/30 disabled:opacity-70 disabled:cursor-not-allowed group"
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating AI Campaign...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Generate Campaign
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default CampaignInputs;
