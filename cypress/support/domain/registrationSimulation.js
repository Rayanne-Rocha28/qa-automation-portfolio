// Simulação inspirada em regra real relatada por Rayanne: senha sem caracteres especiais.
export function validateRegistration({ name, email, password }) {
  const errors = [];
  if (!name) errors.push('Nome é obrigatório');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) errors.push('E-mail inválido');
  if (!password || password.length < 8) errors.push('Senha deve ter ao menos 8 caracteres');
  if (/[^A-Za-z0-9]/.test(password || '')) errors.push('Senha não permite caracteres especiais');
  return { valid: errors.length === 0, errors };
}
