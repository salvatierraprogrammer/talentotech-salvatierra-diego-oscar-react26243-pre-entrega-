// src/components/Login/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password)
      .then((userCredential) => {
        console.log("Usuario logueado:", userCredential.user);
        navigate('/');
      })
      .catch((error) => {
        alert("Error: " + error.message);
      });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    signup(email, password)
      .then((userCredential) => {
        console.log("Usuario registrado:", userCredential.user);
        alert("¡Registro exitoso!");
        navigate('/');
      })
      .catch((error) => {
        alert("Error: " + error.message);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      handleRegister(e);
    } else {
      handleLogin(e);
    }
  };

  return (
    <div>
      <h2>{isRegister ? "Registrarse" : "Iniciar Sesión"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          required
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          required
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">{isRegister ? "Registrarse" : "Ingresar"}</button>
      </form>

      <p>
        {isRegister ? "¿Ya tenés cuenta?" : "¿No tenés cuenta?"}{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setIsRegister(!isRegister);
            setEmail("");
            setPassword("");
          }}
        >
          {isRegister ? "Iniciar sesión" : "Registrarse"}
        </a>
      </p>
    </div>
  );
};

export default Login;   