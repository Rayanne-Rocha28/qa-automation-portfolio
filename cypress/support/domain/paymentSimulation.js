// Simulação de portfólio: regras genéricas de pagamento, sem dados de clientes.
export function calculateTotals(items, taxRate = 0.08) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Number((subtotal * taxRate).toFixed(2));
  return { subtotal: Number(subtotal.toFixed(2)), tax, total: Number((subtotal + tax).toFixed(2)) };
}
export function validatePayment(method, data = {}) {
  if (method === 'pix') return { approved: true, status: 'aguardando_confirmacao_pix' };
  if (method === 'boleto') return { approved: true, status: 'boleto_gerado' };
  if (method === 'cartao') {
    const digits = String(data.cardNumber || '').replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return { approved: false, error: 'Número do cartão inválido' };
    if (!data.holder) return { approved: false, error: 'Titular é obrigatório' };
    return { approved: true, status: 'pagamento_aprovado', installments: data.installments || 1 };
  }
  if (method === 'hibrido') {
    if (!data.pixAmount || !data.cardAmount) return { approved: false, error: 'Pagamento híbrido exige PIX e cartão' };
    return { approved: true, status: 'pagamento_hibrido_aprovado' };
  }
  return { approved: false, error: 'Método de pagamento não suportado' };
}
