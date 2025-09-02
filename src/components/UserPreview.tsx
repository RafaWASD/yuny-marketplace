import { useGlobal } from '../context/GlobalContext';
import { Button } from './ui/button';

export default function UserPreview({ onClose }: { onClose: () => void }) {
  const { user, setUser } = useGlobal();
  if (!user) return null;
  return (
    <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
      <div className="p-4 border-b-2 text-purple-600 font-bold text-lg flex justify-between items-center">
        Usuário
        <button onClick={onClose} className="text-gray-400 hover:text-purple-600 text-xl">×</button>
      </div>
      <div className="p-4 space-y-2">
        <div className="font-semibold text-gray-700">{user.name}</div>
        <div className="text-gray-500 text-sm">{user.email}</div>
        <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold text-sm mt-2">
          <span>Pontos:</span>
          <span>{user.points.toLocaleString('pt-BR')}</span>
        </div>
      </div>
      <div className="p-4 border-t">
        <Button className="w-full bg-red-500 text-white hover:bg-red-600" onClick={() => { setUser(null); onClose(); }}>
          Cerrar sessão
        </Button>
      </div>
    </div>
  );
}
