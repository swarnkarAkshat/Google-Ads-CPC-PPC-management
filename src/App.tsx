import { useState } from 'react';
import { Bot, Sparkles, Mail } from 'lucide-react';
import CampaignInputs from './components/CampaignInputs';
import CampaignOutput from './components/CampaignOutput';

function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaignData, setCampaignData] = useState<any>(null);

  const handleGenerate = async (data: any) => {
    setIsGenerating(true);

    try {
      // Send data to n8n webhook
      const response = await fetch('https://n8n.ianman.com/webhook/ads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      let result = null;
      try {
        result = await response.json();
      } catch (e) {
        console.log('Webhook did not return JSON');
      }

      if (result) {
        // n8n often returns an array containing the data object. 
        // If it's an array, extract the first item to ensure our UI can read it.
        if (Array.isArray(result) && result.length > 0) {
          setCampaignData(result[0]);
        } else {
          setCampaignData(result);
        }
      } else {
        // Fallback if no response at all
        setCampaignData({});
      }
    } catch (error) {
      console.error('Error sending data to webhook:', error);
      alert('Failed to connect to n8n webhook. Please ensure the webhook URL is correct and active.');
      setCampaignData({});
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Global Header */}
      <header className="w-full bg-white border-b border-slate-200 shadow-sm z-20 flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <img
            src="https://www.essnps.com/wp-content/uploads/2025/07/ESSNPS%C2%AE.svg?x79271"
            alt="ESSNPS Logo"
            className="h-[44px] w-[175px] object-contain"
          />
        </div>
        <div>
          <a href="mailto:rfq@essnps.com" className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center">
            <Mail className="w-4 h-4 mr-2" /> rfq@essnps.com
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Left Panel - Inputs (35%) */}
        <div className="w-full md:w-[35%] h-full md:h-[calc(100vh-77px)] overflow-y-auto border-r border-slate-200 bg-white shadow-[2px_0_10px_rgba(0,0,0,0.02)] z-10 relative">
          <div className="p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Campaign Details</h2>
              <p className="text-slate-500 text-sm mt-1">Tell us about your business to generate high-converting ad copy.</p>
            </div>

            <CampaignInputs onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>
        </div>

        {/* Right Panel - Output (65%) */}
        <div className="w-full md:w-[65%] h-full md:h-[calc(100vh-77px)] overflow-y-auto bg-slate-50/50">
          <div className="p-6 md:p-8 lg:p-12 max-w-5xl mx-auto">
            <CampaignOutput data={campaignData} isGenerating={isGenerating} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
