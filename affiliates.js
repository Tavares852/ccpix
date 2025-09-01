const express = require('express');
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Tornar-se afiliado
router.post('/join', authenticateToken, (req, res) => {
  const user_id = req.user.userId;

  // Verificar se já é afiliado
  db.get('SELECT * FROM affiliates WHERE user_id = ?', [user_id], (err, affiliate) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (affiliate) {
      return res.status(400).json({ error: 'Usuário já é afiliado' });
    }

    // Gerar código de referência único
    const referralCode = generateReferralCode();

    // Inserir afiliado
    db.run('INSERT INTO affiliates (user_id, referral_code) VALUES (?, ?)', 
      [user_id, referralCode], 
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Erro ao criar afiliado' });
        }

        res.status(201).json({
          message: 'Afiliado criado com sucesso',
          affiliate_id: this.lastID,
          referral_code: referralCode,
          commission_rate: 0.10
        });
      }
    );
  });
});

// Obter dashboard do afiliado
router.get('/dashboard', authenticateToken, (req, res) => {
  const user_id = req.user.userId;

  db.get('SELECT * FROM affiliates WHERE user_id = ?', [user_id], (err, affiliate) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!affiliate) {
      return res.status(404).json({ error: 'Usuário não é afiliado' });
    }

    // Obter estatísticas do afiliado
    db.all(`
      SELECT 
        COUNT(*) as total_referrals,
        SUM(amount) as total_commission,
        DATE(created_at) as date,
        COUNT(*) as daily_referrals
      FROM purchases p
      JOIN users u ON p.user_id = u.id
      WHERE u.referred_by = ?
      GROUP BY DATE(created_at)
      ORDER BY created_at DESC
      LIMIT 30
    `, [affiliate.referral_code], (err, stats) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      // Calcular comissões pendentes e pagas
      const totalCommission = stats.reduce((sum, stat) => sum + (stat.total_commission || 0), 0) * affiliate.commission_rate;
      const pendingCommission = totalCommission - affiliate.total_earnings;

      res.json({
        affiliate_info: {
          id: affiliate.id,
          referral_code: affiliate.referral_code,
          commission_rate: affiliate.commission_rate,
          total_earnings: affiliate.total_earnings,
          pending_commission: Math.max(0, pendingCommission)
        },
        stats: {
          total_referrals: stats.reduce((sum, stat) => sum + stat.total_referrals, 0),
          total_commission: totalCommission,
          daily_stats: stats
        }
      });
    });
  });
});

// Solicitar saque de comissões
router.post('/withdraw', authenticateToken, (req, res) => {
  const { amount, pix_key } = req.body;
  const user_id = req.user.userId;

  if (!amount || !pix_key) {
    return res.status(400).json({ error: 'Valor e chave PIX são obrigatórios' });
  }

  if (amount < 10) {
    return res.status(400).json({ error: 'Valor mínimo para saque é R$ 10,00' });
  }

  // Verificar se é afiliado e tem saldo suficiente
  db.get('SELECT * FROM affiliates WHERE user_id = ?', [user_id], (err, affiliate) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!affiliate) {
      return res.status(404).json({ error: 'Usuário não é afiliado' });
    }

    // Calcular saldo disponível (simplificado)
    const availableBalance = affiliate.total_earnings; // Em um sistema real, seria mais complexo

    if (amount > availableBalance) {
      return res.status(400).json({ error: 'Saldo insuficiente para saque' });
    }

    // Registrar solicitação de saque
    db.run('INSERT INTO payments (user_id, amount, type, pix_key, status) VALUES (?, ?, ?, ?, ?)', 
      [user_id, amount, 'withdrawal', pix_key, 'pending'], 
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Erro ao processar saque' });
        }

        // Atualizar saldo do afiliado
        db.run('UPDATE affiliates SET total_earnings = total_earnings - ? WHERE user_id = ?', 
          [amount, user_id], 
          (err) => {
            if (err) {
              return res.status(500).json({ error: 'Erro ao atualizar saldo' });
            }

            res.json({
              message: 'Saque solicitado com sucesso',
              withdrawal_id: this.lastID,
              amount,
              pix_key,
              status: 'pending',
              estimated_processing: '15 minutos'
            });
          }
        );
      }
    );
  });
});

// Obter estatísticas gerais do programa de afiliados
router.get('/stats', (req, res) => {
  db.all(`
    SELECT 
      COUNT(*) as total_affiliates,
      SUM(total_earnings) as total_paid_commissions,
      AVG(commission_rate) as avg_commission_rate
    FROM affiliates
  `, (err, affiliateStats) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    db.all(`
      SELECT 
        COUNT(*) as total_withdrawals,
        SUM(amount) as total_withdrawn,
        status,
        COUNT(*) as count_by_status
      FROM payments 
      WHERE type = 'withdrawal'
      GROUP BY status
    `, (err, withdrawalStats) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      res.json({
        affiliates: affiliateStats[0] || { total_affiliates: 0, total_paid_commissions: 0, avg_commission_rate: 0 },
        withdrawals: withdrawalStats,
        commission_levels: [
          { level: 1, rate: 0.10, min_referrals: 0 },
          { level: 2, rate: 0.15, min_referrals: 10 },
          { level: 3, rate: 0.20, min_referrals: 25 },
          { level: 4, rate: 0.25, min_referrals: 50 },
          { level: 5, rate: 0.30, min_referrals: 100 }
        ]
      });
    });
  });
});

// Função auxiliar para gerar código de referência
function generateReferralCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

module.exports = router;

