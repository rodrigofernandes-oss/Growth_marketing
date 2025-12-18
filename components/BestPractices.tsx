import React from 'react';
import { BookOpen, CheckCircle } from 'lucide-react';

const BestPractices: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="p-6 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-600" />
          <h2 className="text-lg font-semibold text-slate-800">Guia de Padronização & Boas Práticas</h2>
        </div>
        <p className="text-sm text-slate-500 mt-1">Referência rápida para manter a governança dos seus dados.</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Regras de Ouro
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Use sempre <strong>minúsculas</strong>.</li>
              <li>• Substitua espaços por <strong>underscore (_)</strong>.</li>
              <li>• <strong>Nunca</strong> use acentos ou caracteres especiais (ç, ã).</li>
              <li>• Mantenha consistência (ex: não alterne entre <em>facebook</em> e <em>fb</em>).</li>
            </ul>
          </div>
          
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2">Estrutura de Campanha</h3>
            <div className="font-mono text-xs bg-white p-2 rounded border border-slate-200 text-slate-600 mb-2">
              {'{DATA}_{OBJETIVO}_{DETALHE}'}
            </div>
            <p className="text-xs text-slate-500">
              Ex: <code>18122025_conversao_oferta_natal</code>. Essa estrutura permite filtrar relatórios por data, funil ou ação específica facilmente.
            </p>
          </div>
        </div>

        <h3 className="font-semibold text-slate-800 mb-4">Exemplos Práticos por Canal</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-medium">Canal / Contexto</th>
                <th className="px-4 py-3 font-medium">Exemplo de UTM Completa</th>
                <th className="px-4 py-3 font-medium">Explicação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-700">E-mail Marketing<br/><span className="text-xs font-normal text-slate-500">Newsletter</span></td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 break-all">
                  ?utm_source=newsletter<br/>
                  &utm_medium=email<br/>
                  &utm_campaign=15032024_retencao_resumo_semanal<br/>
                  &utm_content=banner_destaque
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">
                  Identifica a régua (newsletter), o canal (email) e o objetivo de manter o usuário engajado (retencao). O content diferencia qual link foi clicado.
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-700">WhatsApp<br/><span className="text-xs font-normal text-slate-500">Recuperação</span></td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 break-all">
                  ?utm_source=whatsapp<br/>
                  &utm_medium=social<br/>
                  &utm_campaign=20032024_conversao_carrinho_abandonado<br/>
                  &utm_content=msg_texto_v1
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">
                  Fundamental separar whatsapp de social orgânico geral. O objetivo é claro: conversão de um carrinho perdido.
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-700">Mídia Paga<br/><span className="text-xs font-normal text-slate-500">Meta Ads</span></td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 break-all">
                  ?utm_source=meta_ads<br/>
                  &utm_medium=cpc<br/>
                  &utm_campaign=10042024_awareness_lancamento_verao<br/>
                  &utm_term=lookalike_1pct
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">
                  Usa <em>cpc</em> ou <em>paid_social</em> como mídia. O termo (utm_term) é usado aqui para identificar a audiência ou segmentação do anúncio.
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-700">SMS<br/><span className="text-xs font-normal text-slate-500">Oferta Relâmpago</span></td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 break-all">
                  ?utm_source=sms_gatekeeper<br/>
                  &utm_medium=sms<br/>
                  &utm_campaign=05052024_winback_oferta_24h<br/>
                  &utm_content=link_encurtado
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">
                  Campanhas de Winback visam recuperar inativos. SMS exige links curtos, então a UTM garante que o rastreio persista após o redirecionamento.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BestPractices;