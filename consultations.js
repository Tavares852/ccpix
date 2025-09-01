const express = require('express');
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Consultar BIN de cartão
router.post('/bin', authenticateToken, (req, res) => {
  const { bin_number } = req.body;
  const user_id = req.user.userId;

  if (!bin_number || bin_number.length < 6) {
    return res.status(400).json({ error: 'BIN deve ter pelo menos 6 dígitos' });
  }

  // Simular consulta de BIN (em um sistema real, isso seria uma consulta a uma API externa)
  const binInfo = simulateBinLookup(bin_number);

  // Registrar consulta no banco
  db.run('INSERT INTO consultations (user_id, type, query, result) VALUES (?, ?, ?, ?)', 
    [user_id, 'bin', bin_number, JSON.stringify(binInfo)], 
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erro ao registrar consulta' });
      }

      res.json({
        consultation_id: this.lastID,
        bin: bin_number,
        result: binInfo
      });
    }
  );
});

// Consultar saldo e limite de cartão
router.post('/balance', authenticateToken, (req, res) => {
  const { card_number } = req.body;
  const user_id = req.user.userId;

  if (!card_number || card_number.length < 16) {
    return res.status(400).json({ error: 'Número do cartão inválido' });
  }

  // Simular consulta de saldo (em um sistema real, isso seria uma consulta a uma API externa)
  const balanceInfo = simulateBalanceLookup(card_number);

  // Registrar consulta no banco
  db.run('INSERT INTO consultations (user_id, type, query, result) VALUES (?, ?, ?, ?)', 
    [user_id, 'balance', card_number, JSON.stringify(balanceInfo)], 
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erro ao registrar consulta' });
      }

      res.json({
        consultation_id: this.lastID,
        card_number: card_number.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 **** **** $4'),
        result: balanceInfo
      });
    }
  );
});

// Obter histórico de consultas do usuário
router.get('/history', authenticateToken, (req, res) => {
  const user_id = req.user.userId;
  const { limit = 50, offset = 0 } = req.query;

  db.all('SELECT * FROM consultations WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?', 
    [user_id, parseInt(limit), parseInt(offset)], 
    (err, consultations) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      const formattedConsultations = consultations.map(consultation => ({
        ...consultation,
        result: JSON.parse(consultation.result),
        query: consultation.type === 'balance' ? 
          consultation.query.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 **** **** $4') : 
          consultation.query
      }));

      res.json(formattedConsultations);
    }
  );
});

// Obter estatísticas de consultas
router.get('/stats', (req, res) => {
  db.all(`
    SELECT 
      COUNT(*) as total_consultations,
      type,
      COUNT(*) as count_by_type,
      DATE(created_at) as date,
      COUNT(*) as daily_count
    FROM consultations 
    GROUP BY type, DATE(created_at)
    ORDER BY created_at DESC
    LIMIT 30
  `, (err, stats) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    db.get('SELECT COUNT(*) as total FROM consultations', (err, total) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      res.json({
        total_consultations: total.total,
        daily_stats: stats
      });
    });
  });
});

// Função auxiliar para simular consulta de BIN
function simulateBinLookup(bin) {
  const binData = {
    '411111': { brand: 'Visa', type: 'Credit', country: 'US', bank: 'Chase Bank' },
    '555555': { brand: 'Mastercard', type: 'Credit', country: 'US', bank: 'Bank of America' },
    '378282': { brand: 'American Express', type: 'Credit', country: 'US', bank: 'American Express' },
    '453212': { brand: 'Visa', type: 'Debit', country: 'BR', bank: 'Banco do Brasil' },
    '400012': { brand: 'Visa', type: 'Credit', country: 'BR', bank: 'Itaú' }
  };

  const binPrefix = bin.substring(0, 6);
  const defaultInfo = { brand: 'Unknown', type: 'Unknown', country: 'Unknown', bank: 'Unknown' };
  
  return binData[binPrefix] || defaultInfo;
}

// Função auxiliar para simular consulta de saldo
function simulateBalanceLookup(cardNumber) {
  // Simular diferentes cenários baseados no último dígito
  const lastDigit = parseInt(cardNumber.slice(-1));
  
  if (lastDigit % 2 === 0) {
    return {
      status: 'active',
      balance: Math.floor(Math.random() * 5000) + 100,
      limit: Math.floor(Math.random() * 10000) + 1000,
      available_limit: Math.floor(Math.random() * 8000) + 500,
      last_transaction: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    };
  } else {
    return {
      status: Math.random() > 0.3 ? 'active' : 'blocked',
      balance: Math.floor(Math.random() * 2000),
      limit: Math.floor(Math.random() * 5000) + 500,
      available_limit: Math.floor(Math.random() * 3000),
      last_transaction: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString()
    };
  }
}

module.exports = router;

