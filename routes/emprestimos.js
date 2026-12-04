const express = require('express');
const mongoose = require('mongoose');
const Emprestimo = require('../models/Emprestimo');
const Livro = require('../models/Livro');

const router = express.Router();

function dataValida(data) {
  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    return false;
  }

  const dataUtc = new Date(`${data}T00:00:00.000Z`);
  return !Number.isNaN(dataUtc.getTime()) && dataUtc.toISOString().slice(0, 10) === data;
}

function validarId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(404).json({ message: 'Empréstimo não encontrado.' });
  }

  next();
}

async function buscarEmprestimo(req, res, next) {
  try {
    req.emprestimo = await Emprestimo.findById(req.params.id);
    if (!req.emprestimo) {
      return res.status(404).json({ message: 'Empréstimo não encontrado.' });
    }

    return next();
  } catch (error) {
    return next(error);
  }
}

function validarCampos(req, res, next) {
  const body = req.body || {};
  const camposObrigatorios = [
    { nome: 'livro_id', rotulo: 'livro_id' },
    { nome: 'nome_leitor', rotulo: 'nome_leitor' },
    { nome: 'data_emprestimo', rotulo: 'data_emprestimo' },
    { nome: 'data_prevista_devolucao', rotulo: 'data_prevista_devolucao' },
  ];
  const ausentes = camposObrigatorios.filter(
    ({ nome }) => typeof body[nome] !== 'string' || body[nome].trim() === ''
  );

  if (ausentes.length > 0) {
    const campos = ausentes.map(({ rotulo }) => `"${rotulo}"`).join(', ');
    return res.status(400).json({
      message: `Os campos ${campos} são obrigatórios.`,
    });
  }

  if (!mongoose.isObjectIdOrHexString(body.livro_id)) {
    return res.status(404).json({ message: 'Livro associado não encontrado.' });
  }

  if (typeof body.nome_leitor !== 'string') {
    return res.status(400).json({ message: 'O campo "nome_leitor" deve ser um texto.' });
  }

  const datasObrigatorias = [
    { nome: 'data_emprestimo', rotulo: 'data_emprestimo' },
    { nome: 'data_prevista_devolucao', rotulo: 'data_prevista_devolucao' },
  ];

  for (const { nome, rotulo } of datasObrigatorias) {
    if (!dataValida(body[nome])) {
      return res.status(400).json({
        message: `O campo "${rotulo}" deve conter uma data válida no formato AAAA-MM-DD.`,
      });
    }
  }

  if (
    body.data_devolucao !== undefined &&
    body.data_devolucao !== null &&
    body.data_devolucao !== '' &&
    !dataValida(body.data_devolucao)
  ) {
    return res.status(400).json({
      message: 'O campo "data_devolucao" deve estar vazio ou conter uma data válida no formato AAAA-MM-DD.',
    });
  }

  if (
    body.telefone_leitor !== undefined &&
    body.telefone_leitor !== null &&
    typeof body.telefone_leitor !== 'string'
  ) {
    return res.status(400).json({ message: 'O campo "telefone_leitor" deve ser um texto.' });
  }

  return next();
}

async function validarLivroExiste(req, res, next) {
  try {
    const livro = await Livro.findById(req.body.livro_id);
    if (!livro) {
      return res.status(404).json({ message: 'Livro associado não encontrado.' });
    }

    return next();
  } catch (error) {
    return next(error);
  }
}

async function validarLivroDisponivel(req, res, next) {
  try {
    const livroId = new mongoose.Types.ObjectId(String(req.body.livro_id));
    const emprestimoAberto = await Emprestimo.findOne({
      livro_id: livroId,
      $or: [
        { data_devolucao: null },
        { data_devolucao: '' },
        { data_devolucao: { $exists: false } },
      ],
    });

    if (emprestimoAberto) {
      return res.status(400).json({
        mensagem: 'Este livro já está emprestado e não possui data de devolução',
      });
    }

    return next();
  } catch (error) {
    return next(error);
  }
}

function dadosEmprestimo(body) {
  return {
    livro_id: body.livro_id,
    nome_leitor: body.nome_leitor.trim(),
    telefone_leitor: body.telefone_leitor?.trim() || undefined,
    data_emprestimo: body.data_emprestimo,
    'data_prevista_devolucao': body['data_prevista_devolucao'],
    data_devolucao: body.data_devolucao || null,
  };
}

router.get('/', async (req, res, next) => {
  try {
    const emprestimos = await Emprestimo.find().sort({ data_emprestimo: -1 });
    return res.status(200).json(emprestimos);
  } catch (error) {
    return next(error);
  }
});

router.post('/', validarCampos, validarLivroExiste, validarLivroDisponivel, async (req, res, next) => {
  try {
    const emprestimo = await Emprestimo.create(dadosEmprestimo(req.body));
    return res.status(201).json(emprestimo);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: error.message });
    }

    return next(error);
  }
});

router.get('/:id', validarId, buscarEmprestimo, (req, res) => {
  return res.status(200).json(req.emprestimo);
});

router.put('/:id', validarId, buscarEmprestimo, validarCampos, validarLivroExiste, async (req, res, next) => {
  try {
    Object.assign(req.emprestimo, dadosEmprestimo(req.body));
    await req.emprestimo.save();
    return res.status(200).json(req.emprestimo);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: error.message });
    }

    return next(error);
  }
});

router.delete('/:id', validarId, buscarEmprestimo, async (req, res, next) => {
  try {
    await req.emprestimo.deleteOne();
    return res.status(200).json({ message: 'Empréstimo excluído com sucesso.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
