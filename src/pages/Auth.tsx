import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import * as authService from '../api/auth';
import { safeToastSuccess, safeToastError } from '../utils/toast';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const { setUser } = useGlobal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authService.login(email, password);
      setUser(res.user);
      void safeToastSuccess('Login realizado');
      onSuccess();
      navigate('/');
    } catch (err) {
      void safeToastError('Usuário ou senha inválidos');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <label className="block text-sm font-medium text-gray-700">Tipo de conta</label>
  <select className="w-full mt-1 border border-gray-200 rounded-lg p-3 bg-white text-black">
          <option>Usuário</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
  <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-black" placeholder="seu@email.com" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Senha</label>
        <div className="relative">
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 pr-12 text-black" placeholder="Sua senha" />
          <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Lembrar-me</label>
        <a className="text-sm text-purple-600">Esqueci minha senha</a>
      </div>
      <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white">
        {loading ? 'Entrando...' : 'Entrar'}
      </Button>
    </form>
  );
}

function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [accept, setAccept] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!accept) {
      void safeToastError('Aceite os termos para continuar');
      return;
    }
    if (password !== confirm) {
      void safeToastError('Senhas não batem');
      return;
    }
    setLoading(true);
    // Aquí podemos llamar al endpoint de registro cuando exista; de momento simulamos éxito
    setTimeout(() => {
      setLoading(false);
      void safeToastSuccess('Conta criada com sucesso');
      onSuccess();
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <label className="block text-sm font-medium text-gray-700">Tipo de conta</label>
  <select className="w-full mt-1 border border-gray-200 rounded-lg p-3 bg-white text-black">
          <option>Usuário</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Nome completo</label>
  <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-black" placeholder="Seu nome completo" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
  <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-black" placeholder="seu@email.com" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Telefone</label>
  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-black" placeholder="(11) 99999-9999" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Senha</label>
        <div className="relative">
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 pr-12 text-black" placeholder="Mínimo 8 caracteres" />
          <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Confirmar senha</label>
  <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-black" placeholder="Confirme sua senha" />
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={accept} onChange={(e) => setAccept(e.target.checked)} />
        <div className="text-sm">Aceito os <a className="text-purple-600">termos de uso</a> e <a className="text-purple-600">política de privacidade</a></div>
      </div>
      <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white">
        {loading ? 'Criando...' : 'Criar conta'}
      </Button>
    </form>
  );
}

export default function Auth({ initialTab }: { initialTab?: 'login' | 'register' }) {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab || 'login');

  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
  <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
        <div className="flex border-b border-gray-100 mb-6 rounded-t-lg overflow-hidden">
          <button onClick={() => setTab('login')} className={`flex-1 py-3 ${tab === 'login' ? 'bg-white text-gray-800' : 'bg-gray-50 text-gray-500'}`}>Entrar</button>
          <button onClick={() => setTab('register')} className={`flex-1 py-3 ${tab === 'register' ? 'bg-white text-gray-800' : 'bg-gray-50 text-gray-500'}`}>Cadastrar</button>
        </div>

  <h1 className={`${tab === 'register' ? 'text-lg' : 'text-2xl'} font-extrabold mb-6 pb-2 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-center`}>
          {tab === 'login' ? 'Login' : 'Crie sua conta'}
        </h1>

  <div className="w-full max-w-2xl mx-auto">
          <div className="space-y-6">
            {tab === 'login' ? <LoginForm onSuccess={() => {}} /> : <RegisterForm onSuccess={() => setTab('login')} />}
          </div>
        </div>

        {tab === 'login' && (
          <div className="mt-6 text-xs text-gray-400 text-center">
            Usuários de prueba:<br />
            <span className="font-bold text-gray-700">joao</span> / <span className="font-bold text-gray-700">123456</span><br />
            <span className="font-bold text-gray-700">maria</span> / <span className="font-bold text-gray-700">abcdef</span>
          </div>
        )}
      </div>
    </div>
  );
}
