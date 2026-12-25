// Simulação genérica de validações financeiras (sem instituição ou dado real).
export function validateTransaction(tx) {
  const errors = [];
  if (!tx.accountId) errors.push('Conta é obrigatória');
  if (!(tx.amount > 0)) errors.push('Valor deve ser positivo');
  if (!['credito', 'debito', 'pix', 'boleto'].includes(tx.type)) errors.push('Tipo inválido');
  if (tx.type === 'pix' && !tx.pixKey) errors.push('Chave PIX é obrigatória');
  return { valid: errors.length === 0, errors };
}
export function applyTransaction(balance, tx) {
  const check = validateTransaction(tx);
  if (!check.valid) return { ok: false, balance, errors: check.errors };
  const delta = tx.type === 'credito' ? tx.amount : -tx.amount;
  if (balance + delta < 0) return { ok: false, balance, errors: ['Saldo insuficiente'] };
  return { ok: true, balance: Number((balance + delta).toFixed(2)), errors: [] };
}
