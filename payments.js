const express = require('express');
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Adicionar saldo via PIX
router.post('/add_balance', authenticateToken, (req, res) => {
  const { amount } = req.body;
  const user_id = req.user.userId;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Valor deve ser maior que zero' });
  }

  if (amount < 10) {
    return res.status(400).json({ error: 'Valor mínimo é R$ 10,00' });
  }

  // Gerar QR Code PIX simulado
  const pixData = generatePixQRCode(amount);

  // Registrar pagamento pendente
  db.run('INSERT INTO payments (user_id, amount, type, status) VALUES (?, ?, ?, ?)', 
    [user_id, amount, 'deposit', 'pending'], 
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erro ao processar pagamento' });
      }

      res.json({
        payment_id: this.lastID,
        amount,
        pix_qr_code: pixData.qr_code,
        pix_key: pixData.pix_key,
        expiry_time: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutos
        status: 'pending'
      });
    }
  );
});

// Verificar status do pagamento
router.get('/status/:payment_id', authenticateToken, (req, res) => {
  const { payment_id } = req.params;
  const user_id = req.user.userId;

  db.get('SELECT * FROM payments WHERE id = ? AND user_id = ?', [payment_id, user_id], (err, payment) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!payment) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }

    // Simular confirmação automática após alguns segundos (para demonstração)
    if (payment.status === 'pending' && payment.type === 'deposit') {
      const timeSinceCreation = Date.now() - new Date(payment.created_at).getTime();
      
      // Se passou mais de 30 segundos, simular confirmação
      if (timeSinceCreation > 30000) {
        db.serialize(() => {
          db.run('BEGIN TRANSACTION');

          // Atualizar status do pagamento
          db.run('UPDATE payments SET status = "completed" WHERE id = ?', [payment_id], (err) => {
            if (err) {
              db.run('ROLLBACK');
              return res.status(500).json({ error: 'Erro ao atualizar pagamento' });
            }

            // Adicionar saldo ao usuário
            db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [payment.amount, user_id], (err) => {
              if (err) {
                db.run('ROLLBACK');
                return res.status(500).json({ error: 'Erro ao adicionar saldo' });
              }

              db.run('COMMIT');

              res.json({
                ...payment,
                status: 'completed',
                confirmed_at: new Date().toISOString()
              });
            });
          });
        });
      } else {
        res.json(payment);
      }
    } else {
      res.json(payment);
    }
  });
});

// Obter histórico de pagamentos
router.get('/history', authenticateToken, (req, res) => {
  const user_id = req.user.userId;
  const { limit = 50, offset = 0, type } = req.query;

  let query = 'SELECT * FROM payments WHERE user_id = ?';
  const params = [user_id];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }

  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), parseInt(offset));

  db.all(query, params, (err, payments) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    res.json(payments);
  });
});

// Obter saldo atual do usuário
router.get('/balance', authenticateToken, (req, res) => {
  const user_id = req.user.userId;

  db.get('SELECT balance FROM users WHERE id = ?', [user_id], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    // Obter estatísticas de pagamentos
    db.all(`
      SELECT 
        type,
        status,
        COUNT(*) as count,
        SUM(amount) as total_amount
      FROM payments 
      WHERE user_id = ?
      GROUP BY type, status
    `, [user_id], (err, stats) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      res.json({
        current_balance: user.balance,
        payment_stats: stats
      });
    });
  });
});

// Função auxiliar para gerar QR Code PIX simulado
function generatePixQRCode(amount) {
  // Em um sistema real, isso integraria com uma API de pagamentos
  const pixKey = 'contato@ccpix.cc';
  const qrCodeData = `00020126580014BR.GOV.BCB.PIX0136${pixKey}5204000053039865802BR5913CCPIX SERVICOS6009SAO PAULO62070503***6304`;
  
  return {
    pix_key: pixKey,
    qr_code: qrCodeData,
    amount: amount
  };
}

// Simular webhook de confirmação de pagamento (para testes)
router.post('/webhook/confirm/:payment_id', (req, res) => {
  const { payment_id } = req.params;
  const { status } = req.body;

  if (status !== 'completed') {
    return res.status(400).json({ error: 'Status inválido' });
  }

  db.get('SELECT * FROM payments WHERE id = ?', [payment_id], (err, payment) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!payment) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }

    if (payment.status === 'completed') {
      return res.json({ message: 'Pagamento já confirmado' });
    }

    db.serialize(() => {
      db.run('BEGIN TRANSACTION');

      // Atualizar status do pagamento
      db.run('UPDATE payments SET status = "completed" WHERE id = ?', [payment_id], (err) => {
        if (err) {
          db.run('ROLLBACK');
          return res.status(500).json({ error: 'Erro ao atualizar pagamento' });
        }

        // Adicionar saldo ao usuário se for depósito
        if (payment.type === 'deposit') {
          db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [payment.amount, payment.user_id], (err) => {
            if (err) {
              db.run('ROLLBACK');
              return res.status(500).json({ error: 'Erro ao adicionar saldo' });
            }

            db.run('COMMIT');
            res.json({ message: 'Pagamento confirmado com sucesso' });
          });
        } else {
          db.run('COMMIT');
          res.json({ message: 'Pagamento confirmado com sucesso' });
        }
      });
    });
  });
});

module.exports = router;

