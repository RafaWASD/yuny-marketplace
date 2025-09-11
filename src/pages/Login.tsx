import { useState } from "react";
import { Eye, EyeOff } from 'lucide-react';
import { useGlobal } from "../context/GlobalContext";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";

const MOCK_USERS = [
  { username: "joao", password: "123456" },
  { username: "maria", password: "abcdef" },
];

export default function Login() {
  const { setUser, loginReturnTo, clearLoginReturnTo } = useGlobal();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = MOCK_USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      setError("");
      setUser({
        id: found.username,
        name: found.username === "joao" ? "João da Silva" : "Maria Souza",
        email: found.username === "joao" ? "joao@yuny.com" : "maria@yuny.com",
        points: found.username === "joao" ? 12345 : 67890,
      });
      const dest = loginReturnTo || "/";
      navigate(dest);
      clearLoginReturnTo();
    } else {
      setError("Usuário ou senha inválidos");
    }
  }

  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
        <h1 className="text-4xl font-extrabold mb-6 pb-2 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-center">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-bold text-gray-600 mb-2">Usuário</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu usuário"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-white placeholder-gray-400 text-gray-700"
              autoFocus
              required
            />
          </div>
          <div>
            <label className="block font-bold text-gray-600 mb-2">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite sua senha"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-white placeholder-gray-400 text-gray-700 pr-12"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
          </div>
          {error && (
            <div className="text-red-500 text-sm text-center font-semibold">{error}</div>
          )}
          <Button className="w-full bg-purple-600 text-white hover:bg-purple-700 text-lg py-3 rounded-lg font-bold">
            Entrar
          </Button>
        </form>
        <div className="mt-6 text-xs text-gray-400 text-center">
          Usuários de prueba:<br />
          <span className="font-bold text-gray-700">joao</span> / <span className="font-bold text-gray-700">123456</span><br />
          <span className="font-bold text-gray-700">maria</span> / <span className="font-bold text-gray-700">abcdef</span>
        </div>
      </div>
    </div>
  );
}
