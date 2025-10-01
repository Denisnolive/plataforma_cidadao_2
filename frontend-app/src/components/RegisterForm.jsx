import React, { useState } from 'react';
import { usersAPI } from '../assets/api';

function RegisterForm() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await usersAPI.registerUser(form);
      localStorage.setItem('token', res.token); // Salva o token JWT
      setSuccess('Cadastro realizado com sucesso!');
      // Redirecionar ou atualizar estado do usuário aqui
    } catch (err) {
      setError(err.message || 'Erro ao cadastrar');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <input name="username" placeholder="Usuário" value={form.username} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Senha" value={form.password} onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
      {error && <div style={{color: 'red'}}>{error}</div>}
      {success && <div style={{color: 'green'}}>{success}</div>}
    </form>
  );
}

export default RegisterForm;
