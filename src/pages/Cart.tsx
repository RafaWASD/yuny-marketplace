import { useGlobal } from '../context/GlobalContext';
import { Button } from '../components/ui/button';

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useGlobal();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <section className="max-w-2xl mx-auto py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h2>
        <p className="text-gray-500">Adicione produtos para verlos aqui.</p>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8">Carrinho de Compras</h2>
      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white rounded-lg shadow p-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-contain rounded bg-gray-100" />
              <div>
                <div className="font-semibold text-gray-900">{item.name}</div>
                <div className="text-gray-500 text-sm">Qtd: {item.quantity}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="font-bold text-lg text-gray-500">{(item.price * item.quantity).toLocaleString('en-US')} pontos</div>
              <Button
                variant="outline"
                className="!border-red-500 !text-red-600 bg-white hover:!bg-red-600 hover:!text-white font-semibold transition-colors duration-150"
                style={{ borderWidth: 1, backgroundColor: '#fff' }}
                onClick={() => removeFromCart(item.id)}
              >
                Remover
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-10 border-t pt-6">
  <div className="text-xl font-bold">Total: {total.toLocaleString('en-US')} pontos</div>
        <Button className="bg-purple-600 text-white hover:bg-purple-700" onClick={clearCart}>
          Limpar Carrinho
        </Button>
      </div>
    </section>
  );
}
