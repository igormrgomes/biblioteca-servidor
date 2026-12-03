const mongoose = require('mongoose');

function dataValida(data) {
  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    return false;
  }

  const dataUtc = new Date(`${data}T00:00:00.000Z`);
  return !Number.isNaN(dataUtc.getTime()) && dataUtc.toISOString().slice(0, 10) === data;
}
  
const emprestimoSchema = new mongoose.Schema({
  livro_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Livro',
    required: [true, 'O livro é obrigatório.'],
  },
  nome_leitor: {
    type: String,
    required: [true, 'O nome do leitor é obrigatório.'],
    trim: true,
  },
  telefone_leitor: {
    type: String,
    trim: true,
  },
  data_emprestimo: {
    type: String,
    required: [true, 'A data do empréstimo é obrigatória.'],
    validate: {
      validator: dataValida,
      message: 'A data do empréstimo deve estar no formato AAAA-MM-DD.',
    },
  },
  'data_prevista_devolucao': {
    type: String,
    required: [true, 'A data prevista de devolucao é obrigatória.'],
    validate: {
      validator: dataValida,
      message: 'A data prevista de devolucao deve estar no formato AAAA-MM-DD.',
    },
  },
  data_devolucao: {
    type: String,
    default: null,
    validate: {
      validator: (data) => data === null || data === '' || dataValida(data),
      message: 'A data de devolucao deve estar no formato AAAA-MM-DD.',
    },
  },
});

module.exports = mongoose.model('Emprestimo', emprestimoSchema);
