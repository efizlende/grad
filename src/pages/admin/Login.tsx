// src/pages/Login.tsx
import { useState } from "react";
import { supabase } from "../../services/supabaseClient";
import { useNavigate } from "react-router-dom";
import { colors } from "../../lib/colors";
import "../../styles/Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // buscar usuário no banco
      const { data: users, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

      if (error) {
        alert("Erro ao buscar usuário: " + error.message);
        return;
      }

      if (!users) {
        alert("Usuário não encontrado");
        return;
      }

      if (users.password_hash !== password) {
        alert("Senha incorreta");
        return;
      }

      // login bem-sucedido
      alert("Login realizado com sucesso!");
      navigate("/admin");

    } catch (err) {
      console.error("Erro inesperado:", err);
      alert("Ocorreu um erro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form animate-login" onSubmit={handleLogin}>
        <h2 className="login-title">Login Admin</h2>

        <input
          type="email"
          className="form-control login-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="form-control login-input"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="btn login-btn"
          disabled={loading}
          style={{ backgroundColor: colors.primary, color: "#fff" }}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
