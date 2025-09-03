import { useState } from "react";

export default function BuyPoints() {
  const [points, setPoints] = useState(1000);
  const handleAddPoints = (v: number) => setPoints((prev) => Math.max(1000, prev + v));
  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Columna izquierda */}
        <div>
          <h1 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent">Comprar pontos</h1>



          {/* Quantos pontos */}
          <div className="mb-8" style={{ paddingTop: '4%' }}>
            <div className="font-bold text-gray-600 text-lg mb-2" style={{ marginTop: '4%' }}>Quantos pontos você quer comprar?</div>
            <input
              type="number"
              value={points}
              onChange={e => setPoints(Math.max(1000, Number(e.target.value)))}
              placeholder="Insira a quantidade de pontos"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent mb-2 bg-white appearance-none placeholder-gray-400 text-gray-700"
              style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
              min={1000}
              step={1000}
            />
            <div className="text-xs text-gray-500 mb-2">Mínimo 1.000 pontos | Máximo 2.000.000 pontos<br />Você deve comprar os pontos em múltiplos de 1.000</div>
            <div className="flex flex-wrap gap-3 mt-2">
              {[1000, 5000, 10000, 50000].map((v) => (
                <button
                  key={v}
                  type="button"
                  className="px-5 py-2 rounded-full border border-purple-500 text-purple-600 font-bold bg-white hover:bg-purple-50 transition"
                  onClick={() => handleAddPoints(v)}
                >
                  + {v.toLocaleString('pt-BR')}
                </button>
              ))}
            </div>
          </div>

          {/*
          <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-xl p-6 flex items-center mt-8 max-w-xl">
            <div>
              <div className="font-bold text-lg mb-1 flex items-center gap-2">
                <span className="inline-block bg-white text-blue-900 rounded px-2 py-0.5 text-xs font-bold mr-2">clube</span> Livelo
              </div>
              <div className="text-sm mb-1">Economize <span className="font-bold">40%</span> com o desconto do Clube Livelo nessa e nas suas próximas compras</div>
              <div className="text-xs">Ative o Clube Livelo e garanta sempre 40% de desconto na compra de pontos.</div>
            </div>
          </div>
          */}
        </div>

        {/* Columna derecha */}
        <div>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm min-h-[480px] flex flex-col">
            <h2 className="text-2xl font-extrabold mb-6">Detalhes do pedido</h2>
            <div className="mb-4">
              <div className="font-bold mb-1">Cupom de desconto</div>
              <div className="flex gap-2">
                <input type="text" placeholder="Insira seu cupom" className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent" />
                <button className="bg-gray-100 border border-gray-300 text-gray-500 rounded-lg px-6 font-semibold flex items-center gap-2 cursor-not-allowed" disabled>
                  Usar <span className="ml-1">🏷️</span>
                </button>
              </div>
              <div className="text-xs text-gray-400 mt-1">Após inserir, clique em usar para aplicar.</div>
            </div>
            <div className="flex-1"></div>
            <div className="flex items-center justify-between mt-8">
              <div className="text-sm text-gray-500 flex items-center gap-2">
                <span>Preço:</span>
                <span className="font-bold text-gray-700">1.000 pontos</span>
                <span className="text-gray-400">por</span>
                <span className="font-bold text-purple-600">R$ 70,00</span>
              </div>
            </div>
            <button className="w-full mt-6 py-3 rounded-lg bg-gray-100 text-gray-400 font-bold text-lg cursor-not-allowed" disabled>Ir para pagamento</button>
          </div>
        </div>
      </div>
    </div>
  );
}
