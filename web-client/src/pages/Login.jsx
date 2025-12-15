// src/pages/Login.jsx
import { useState } from "react";
import { login } from "../auth";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

// 💡 IMPORT FILE CSS BARU
import "../style/Login.css"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      nav("/");
    } catch (err) {
      alert("Login gagal. Cek email/password.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    // 1. Ganti class Tailwind dengan class 'login-container'
    <div className="login-container"> 
      
      {/* 2. Ganti class Tailwind dengan class 'login-card' */}
      <div className="login-card"> 
        
        {/* 3. Ganti class Tailwind dengan class 'login-title' */}
        <h2 className="login-title">SYSTEM ACCESS</h2>

        {/* 4. Ganti class Tailwind dengan class 'login-form' */}
        <form onSubmit={handleSubmit} className="login-form"> 
          
          {/* 5. Terapkan styling input di komponen Input */}
          <Input 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder="Email" 
            type="email" 
            className="login-input" // MENGGUNAKAN CLASS BARU
          />
          
          <Input 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            placeholder="Password" 
            type="password" 
            className="login-input" // MENGGUNAKAN CLASS BARU
          />
          
          {/* 6. Ganti class Tailwind dengan class 'login-button' */}
          <Button 
            type="submit" 
            className="login-button" 
            disabled={loading}
          >
            {loading ? "Memproses..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}