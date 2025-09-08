import { useState } from "react";
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";

// Usuarios simulados
const MOCK_USERS = ["joao", "maria"];

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password || !confirmPassword) {
      setError("Todos os campos são obrigatórios");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }
    // Simulación de validación en el backend
    if (MOCK_USERS.includes(username.toLowerCase()) || password.length < 6) {
      setError("Usuário ou senha inválidos");
      return;
    }
    setError("");
    setSuccess(true);
    setTimeout(() => navigate("/login"), 2500);
  }

  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
        {success ? (
          <div className="flex flex-col items-center justify-center py-12">
            <svg width="64" height="64" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-green-500 mb-4">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Usuário criado com sucesso!</h2>
            <p className="text-gray-500 text-center">Você será redirecionado para o login em instantes...</p>
          </div>
        ) : (
          <>
            <h1 className="text-4xl font-extrabold mb-6 pb-2 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-center">
              Crear cuenta
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-bold text-gray-600 mb-2">Nombre de usuario</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Elige tu usuario"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-white placeholder-gray-400 text-gray-700"
                  autoFocus
                  required
                />
              </div>
              <div>
                <label className="block font-bold text-gray-600 mb-2">Contraseña</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Elige una contraseña"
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
              <div>
                <label className="block font-bold text-gray-600 mb-2">Confirmar contraseña</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repite la contraseña"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-white placeholder-gray-400 text-gray-700 pr-12"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600"
                    onClick={() => setShowConfirm((v) => !v)}
                    tabIndex={-1}
                  >
                    {showConfirm ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
              </div>
              {error && (
                <div className="text-red-500 text-sm text-center font-semibold">{error}</div>
              )}
              <Button className="w-full bg-purple-600 text-white hover:bg-purple-700 text-lg py-3 rounded-lg font-bold">
                Registrarse
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
