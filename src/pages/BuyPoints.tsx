import { useState } from "react";
import { useGlobal } from "../context/GlobalContext";
import { useNavigate } from "react-router-dom";

export default function BuyPoints() {
  const [points, setPoints] = useState(1000);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { user } = useGlobal();
  const navigate = useNavigate();
  const handleAddPoints = (v: number) => setPoints((prev) => Math.max(1000, prev + v));
  const handlePaymentClick = () => {
    if (!user) {
      setShowLoginModal(true);
    } else {
      // Aquí iría la lógica de pago real
    }
  };
  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Columna izquierda */}
        <div className="flex flex-col justify-start items-start w-full">
          <h1 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-left">Comprar pontos</h1>
          <div className="mb-8 w-full">
            <label className="font-bold text-gray-700 text-lg mb-2 block text-left" style={{ marginTop: '4%' }}>Quantos pontos você quer comprar?</label>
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
            <div className="text-xs text-gray-500 mb-4 text-left">Mínimo 1.000 pontos | Máximo 2.000.000 pontos<br />Você deve comprar os pontos em múltiplos de 1.000</div>
            <div className="flex flex-wrap gap-4 justify-center w-full mt-2">
              {[1000, 5000, 10000, 50000].map((v) => (
                <button
                  key={v}
                  type="button"
                  className="px-6 py-2 rounded-full border-2 border-purple-500 text-purple-600 font-bold bg-white hover:bg-purple-50 transition text-base"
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
        <div className="flex flex-col items-stretch w-full">
          <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm min-h-[480px] flex flex-col justify-start">
            <h2 className="text-2xl font-extrabold mb-8 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-left">Detalhes do pedido</h2>
            <div className="mb-6">
              <label className="font-bold mb-1 text-gray-700 pb-2 block text-left">Cupom de desconto</label>
              <div className="flex gap-2 w-full">
                <input type="text" placeholder="Insira seu cupom" className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent text-gray-700 placeholder-gray-400 bg-white" />
                <button className="bg-gray-100 border border-gray-300 text-gray-500 rounded-lg px-6 font-semibold flex items-center gap-2 cursor-not-allowed" disabled>
                  Usar <span className="ml-1">🏷️</span>
                </button>
              </div>
              <div className="text-xs text-gray-400 mt-1 text-left">Após inserir, clique em usar para aplicar.</div>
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
            <button
              className="w-full mt-8 py-3 rounded-lg bg-purple-600 text-white font-bold text-lg hover:bg-purple-700 transition"
              onClick={handlePaymentClick}
            >
              Ir para pagamento
            </button>
            {showLoginModal && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full border border-gray-200 text-center">
                  <h3 className="text-2xl font-bold mb-4 text-purple-700">Faça login ou crie sua conta</h3>
                  <p className="text-gray-600 mb-6">Para finalizar a compra, você precisa estar logado.</p>
                  <div className="flex gap-4 justify-center">
                    <button
                      className="px-6 py-2 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700"
                      onClick={() => { setShowLoginModal(false); navigate('/login'); }}
                    >
                      Login
                    </button>
                    <button
                      className="px-6 py-2 rounded-lg bg-white border border-purple-600 text-purple-600 font-bold hover:bg-purple-50"
                      onClick={() => { setShowLoginModal(false); navigate('/register'); }}
                    >
                      Criar Conta
                    </button>
                  </div>
                  <button
                    className="mt-6 text-xs text-gray-400 underline"
                    onClick={() => setShowLoginModal(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
