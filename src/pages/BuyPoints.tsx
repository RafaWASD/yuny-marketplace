export default function BuyPoints() {
  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Columna izquierda */}
        <div>
          <h1 className="text-4xl text-gradient-to-r from-blue-900 to-blue-700 font-extrabold mb-6">Comprar pontos</h1>
          {/* Alerta */}
          <div className="flex items-start bg-blue-100 border border-blue-200 rounded-lg p-4 mb-8 text-sm relative">
            <span className="mr-3 mt-1 text-blue-500">💡</span>
            <div>
              <span className="font-bold">Dica pra você que vai transferir os pontos.</span><br />
              <span className="text-gray-700">Confira qual o mínimo de pontos da transferência na página do parceiro para saber quantos pontos você precisa comprar.</span>
            </div>
            <button className="absolute right-3 top-3 text-blue-400 hover:text-blue-600">×</button>
          </div>

          {/* Para quem */}
          <div className="mb-6">
            <div className="font-bold text-lg mb-2">Pra quem você quer comprar os pontos?</div>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="destino" defaultChecked className="accent-purple-600 w-5 h-5" />
                <span className="ml-2 font-semibold text-purple-600">Pra mim</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="destino" className="accent-purple-600 w-5 h-5" />
                <span className="ml-2 font-semibold text-gray-400">Pra outra pessoa</span>
              </label>
            </div>
          </div>

          {/* Quantos pontos */}
          <div className="mb-8">
            <div className="font-bold text-lg mb-2">Quantos pontos você quer comprar?</div>
            <input type="number" placeholder="Insira a quantidade de pontos" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent mb-2" />
            <div className="text-xs text-gray-500 mb-2">Mínimo 1.000 pontos | Máximo 2.000.000 pontos<br />Você deve comprar os pontos em múltiplos de 1.000</div>
            <div className="flex flex-wrap gap-3 mt-2">
              {[1000, 5000, 10000, 50000].map((v) => (
                <button key={v} className="px-5 py-2 rounded-full border border-purple-500 text-purple-600 font-bold bg-white hover:bg-purple-50 transition">+ {v.toLocaleString('pt-BR')}</button>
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
