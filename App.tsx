import React, { useState, useEffect } from 'react';
import { 
  Copy, 
  RefreshCw, 
  Link as LinkIcon, 
  Send, 
  Smartphone, 
  Mail, 
  Search, 
  Sparkles,
  AlertCircle,
  Check,
  CheckCircle
} from 'lucide-react';
import { UTMParams, GeneratedUTM, CampaignObjective } from './types';
import { buildFinalUrl, sanitizeString, copyToClipboard, formatDateForCampaign } from './utils';
import BestPractices from './components/BestPractices';
import { getUtmSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [params, setParams] = useState<UTMParams>({
    url: '',
    source: '',
    medium: '',
    campaignDate: new Date().toISOString().split('T')[0],
    campaignObjective: CampaignObjective.AWARENESS,
    campaignDetail: '',
    term: '',
    content: ''
  });

  const [result, setResult] = useState<GeneratedUTM>({ fullUrl: '', campaignName: '' });
  const [copied, setCopied] = useState(false);
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState('');

  // Update result whenever params change
  useEffect(() => {
    setResult(buildFinalUrl(params));
  }, [params]);

  const handleCopy = async () => {
    if (!result.fullUrl) return;
    const success = await copyToClipboard(result.fullUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };

  const applyPreset = (source: string, medium: string) => {
    setParams(prev => ({ ...prev, source, medium }));
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    setAiError('');

    try {
      const suggestion = await getUtmSuggestions(aiPrompt);
      setParams(prev => ({
        ...prev,
        source: suggestion.source || prev.source,
        medium: suggestion.medium || prev.medium,
        campaignObjective: suggestion.objective || prev.campaignObjective,
        campaignDetail: suggestion.detail || prev.campaignDetail,
        content: suggestion.content || prev.content
      }));
    } catch (err) {
      setAiError('Não foi possível gerar sugestões. Verifique a chave de API ou tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg">
              <LinkIcon className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">UTM Master Pro</h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            v2.0 • Padrão Corporativo
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* AI Assistant Section */}
            <div className="bg-gradient-to-br from-indigo-50 to-brand-50 rounded-xl p-5 border border-brand-100 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-indigo-900">Assistente IA</h3>
              </div>
              <p className="text-sm text-indigo-700 mb-3">
                Descreva sua campanha e a IA preencherá os campos seguindo as melhores práticas.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Email de black friday para recuperar clientes inativos..."
                  className="flex-1 text-sm rounded-lg border-brand-200 focus:border-brand-500 focus:ring-brand-500 px-3 py-2"
                />
                <button 
                  onClick={handleAiGenerate}
                  disabled={isGenerating || !aiPrompt}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Gerar'}
                </button>
              </div>
              {aiError && (
                <div className="mt-2 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {aiError}
                </div>
              )}
            </div>

            {/* URL Base */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">1. Destino</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">URL do Site</label>
                <input
                  type="url"
                  name="url"
                  value={params.url}
                  onChange={handleInputChange}
                  placeholder="https://seu-site.com/landing-page"
                  className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                />
              </div>
            </div>

            {/* Source & Medium */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-800">2. Origem & Mídia</h2>
                <div className="flex gap-2">
                  <button onClick={() => applyPreset('meta_ads', 'cpc')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded transition">Meta Ads</button>
                  <button onClick={() => applyPreset('google_ads', 'cpc')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded transition">Google Ads</button>
                  <button onClick={() => applyPreset('newsletter', 'email')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded transition">Email</button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Origem (utm_source) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Send className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="source"
                      value={params.source}
                      onChange={handleInputChange}
                      placeholder="ex: newsletter, google"
                      className="pl-10 w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Mídia (utm_medium) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Smartphone className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="medium"
                      value={params.medium}
                      onChange={handleInputChange}
                      placeholder="ex: email, cpc, social"
                      className="pl-10 w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Generator */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <RefreshCw className="w-24 h-24 text-brand-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">3. Construtor de Campanha</h2>
              <p className="text-sm text-slate-500 mb-4">
                Convenção automática: <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">{'{DATA}_{OBJETIVO}_{DETALHE}'}</code>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                  <input
                    type="date"
                    name="campaignDate"
                    value={params.campaignDate}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Objetivo</label>
                  <select
                    name="campaignObjective"
                    value={params.campaignObjective}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm text-sm"
                  >
                    {Object.values(CampaignObjective).map(obj => (
                      <option key={obj} value={obj}>{obj}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Detalhe</label>
                  <input
                    type="text"
                    name="campaignDetail"
                    value={params.campaignDetail}
                    onChange={handleInputChange}
                    placeholder="ex: oferta_natal"
                    className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm text-sm"
                  />
                </div>
              </div>

              <div className="mt-4 p-3 bg-brand-50 border border-brand-100 rounded-lg flex items-center gap-3">
                <span className="text-xs font-semibold text-brand-700 uppercase tracking-wide">Preview utm_campaign:</span>
                <code className="text-sm text-brand-900 font-mono flex-1 truncate">
                  {result.campaignName || 'Preencha os campos acima...'}
                </code>
              </div>
            </div>

            {/* Optional Params */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">4. Opcionais</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Conteúdo (utm_content)</label>
                  <input
                    type="text"
                    name="content"
                    value={params.content}
                    onChange={handleInputChange}
                    placeholder="ex: botao_azul, banner_top"
                    className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Termo (utm_term)</label>
                  <input
                    type="text"
                    name="term"
                    value={params.term}
                    onChange={handleInputChange}
                    placeholder="ex: tenis_corrida (para Ads)"
                    className="w-full rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 shadow-sm"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Preview */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              
              <div className="bg-slate-800 rounded-xl shadow-xl overflow-hidden border border-slate-700">
                <div className="p-4 bg-slate-900 border-b border-slate-700 flex justify-between items-center">
                  <span className="text-slate-100 font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Link Gerado
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded transition-colors ${result.fullUrl ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
                    {result.fullUrl ? 'Pronto para uso' : 'Aguardando dados'}
                  </span>
                </div>
                <div className="p-6">
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4 min-h-[100px] break-all">
                    {result.fullUrl ? (
                      <p className="font-mono text-sm text-brand-300 leading-relaxed">
                        {result.fullUrl}
                      </p>
                    ) : (
                      <p className="text-slate-500 text-sm italic">
                        Preencha a URL e os parâmetros obrigatórios para gerar o link...
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleCopy}
                    disabled={!result.fullUrl}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
                      copied 
                        ? 'bg-green-600 text-white shadow-[0_0_15px_rgba(22,163,74,0.5)] transform scale-[1.02]' 
                        : result.fullUrl 
                          ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg hover:shadow-brand-500/25' 
                          : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-5 h-5" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        Copiar Link
                      </>
                    )}
                  </button>
                </div>
                
                {/* Validation Info */}
                <div className="px-6 py-4 bg-slate-900/30 border-t border-slate-700">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Status dos Parâmetros</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Origem:</span>
                      <span className={params.source ? "text-green-400 font-mono" : "text-slate-600"}>
                        {sanitizeString(params.source) || "---"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Campanha:</span>
                      <span className={result.campaignName ? "text-green-400 font-mono" : "text-slate-600"}>
                        {result.campaignName || "---"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tips Card */}
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 shadow-sm">
                <div className="flex gap-3">
                  <div className="mt-1">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-amber-800">Lembre-se</h4>
                    <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                      Sempre teste o link gerado antes de enviar sua campanha. Verifique se ele abre a página correta e se os parâmetros persistem na URL.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Documentation Section */}
        <BestPractices />

      </main>

      <footer className="bg-white border-t border-slate-200 mt-12 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Marketing Ops Tools. Desenvolvido para alta performance.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;