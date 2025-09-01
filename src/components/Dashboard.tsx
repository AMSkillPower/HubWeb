import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

function App() {
  const site1Name = import.meta.env.VITE_SITE_1_NAME || 'Primo Sito';
  const site1Url = import.meta.env.VITE_SITE_1_URL || 'https://example1.com';
  const site2Name = import.meta.env.VITE_SITE_2_NAME || 'Secondo Sito';
  const site2Url = import.meta.env.VITE_SITE_2_URL || 'https://example2.com';

  const handleSiteNavigation = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Globe className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Hub di Navigazione
          </h1>
          <p className="text-gray-600">
            Scegli il sito che vuoi visitare
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="space-y-4">
          <button
            onClick={() => handleSiteNavigation(site1Url)}
            className="w-full group bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-xl p-6 transition-all duration-200 hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {site1Name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Vai al primo sito
                </p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </button>

          <button
            onClick={() => handleSiteNavigation(site2Url)}
            className="w-full group bg-white hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-xl p-6 transition-all duration-200 hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-purple-100"
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                  {site2Name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Vai al secondo sito
                </p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-400">
            Hub di navigazione semplice e veloce
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;