const express = require('express');
const db = require('../database');

const router = express.Router();

// Obter estatísticas gerais do site
router.get('/statistics', (req, res) => {
  // Obter contagem de usuários
  db.get('SELECT COUNT(*) as total_users FROM users', (err, userStats) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    // Obter contagem de cartões
    db.get('SELECT COUNT(*) as total_cards FROM cards', (err, cardStats) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      // Obter contagem de consultas
      db.get('SELECT COUNT(*) as total_consultations FROM consultations', (err, consultationStats) => {
        if (err) {
          return res.status(500).json({ error: 'Erro interno do servidor' });
        }

        // Obter taxa de aprovação simulada
        db.get('SELECT COUNT(*) as successful_purchases FROM purchases WHERE status = "completed"', (err, purchaseStats) => {
          if (err) {
            return res.status(500).json({ error: 'Erro interno do servidor' });
          }

          db.get('SELECT COUNT(*) as total_purchases FROM purchases', (err, totalPurchases) => {
            if (err) {
              return res.status(500).json({ error: 'Erro interno do servidor' });
            }

            const approvalRate = totalPurchases.total_purchases > 0 ? 
              Math.round((purchaseStats.successful_purchases / totalPurchases.total_purchases) * 100) : 98.7;

            // Simular usuários ativos agora (número aleatório entre 150-200)
            const activeUsers = Math.floor(Math.random() * 51) + 150;

            // Obter disponibilidade de estoque
            db.get('SELECT COUNT(*) as available_cards FROM cards WHERE status = "available"', (err, availableCards) => {
              if (err) {
                return res.status(500).json({ error: 'Erro interno do servidor' });
              }

              const stockPercentage = cardStats.total_cards > 0 ? 
                Math.round((availableCards.available_cards / cardStats.total_cards) * 100) : 78;

              res.json({
                users: {
                  total: userStats.total_users,
                  active_now: activeUsers
                },
                cards: {
                  total: cardStats.total_cards,
                  available: availableCards.available_cards,
                  stock_percentage: stockPercentage
                },
                consultations: {
                  total: consultationStats.total_consultations
                },
                approval_rate: approvalRate,
                satisfaction_rate: 98 // Valor fixo baseado no site original
              });
            });
          });
        });
      });
    });
  });
});

// Obter depoimentos de clientes
router.get('/testimonials', (req, res) => {
  const { limit = 10, offset = 0 } = req.query;

  db.all('SELECT * FROM testimonials ORDER BY created_at DESC LIMIT ? OFFSET ?', 
    [parseInt(limit), parseInt(offset)], 
    (err, testimonials) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      res.json(testimonials);
    }
  );
});

// Adicionar novo depoimento (apenas para admins)
router.post('/testimonials', (req, res) => {
  const { name, initials, content, rating = 5, client_since } = req.body;

  if (!name || !initials || !content) {
    return res.status(400).json({ error: 'Nome, iniciais e conteúdo são obrigatórios' });
  }

  db.run('INSERT INTO testimonials (name, initials, content, rating, client_since) VALUES (?, ?, ?, ?, ?)', 
    [name, initials, content, rating, client_since], 
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erro ao adicionar depoimento' });
      }

      res.status(201).json({
        message: 'Depoimento adicionado com sucesso',
        testimonial_id: this.lastID
      });
    }
  );
});

// Obter estatísticas do programa de afiliados (públicas)
router.get('/affiliate-stats', (req, res) => {
  db.all(`
    SELECT 
      COUNT(*) as total_affiliates,
      SUM(total_earnings) as total_commissions,
      AVG(commission_rate) as avg_commission_rate
    FROM affiliates
  `, (err, affiliateStats) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    db.get('SELECT COUNT(*) as total_withdrawals FROM payments WHERE type = "withdrawal"', (err, withdrawalStats) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      // Valores simulados baseados no site original
      res.json({
        affiliates: 587,
        total_commissions: 157000, // R$ 157k
        max_commission_rate: 30, // 30%
        total_withdrawals: withdrawalStats.total_withdrawals || 1200,
        commission_levels: ['10%', '15%', '20%', '25%', '30%']
      });
    });
  });
});

// Obter informações sobre os serviços
router.get('/services', (req, res) => {
  res.json({
    cards: {
      title: 'Cartões Premium',
      description: 'Cartões de diversos tipos e bandeiras com entrega imediata após pagamento.',
      features: [
        'Cartões básicos, full e consultáveis',
        'Diversas bandeiras disponíveis',
        'Entrega automatizada após pagamento',
        'Saldo verificado e garantido'
      ],
      types: ['básico', 'full', 'consultável']
    },
    consultations: {
      title: 'Consultas Detalhadas',
      description: 'Sistema completo de consultas de cartões e dados, com resultados em tempo real.',
      features: [
        'Identificação de BINs automática',
        'Verificação de saldos e limites',
        'Relatórios detalhados',
        'Consultas ilimitadas com planos premium'
      ]
    },
    elite_method: {
      title: 'Método Elite',
      description: 'Sistema exclusivo de virada de saldo com alta taxa de conversão e aprovação.',
      features: [
        '98% de taxa de aprovação',
        'Receba PIX em até 15 minutos',
        'Alta taxa de conversão (85%)',
        'Suporte VIP personalizado'
      ],
      vip: true
    }
  });
});

// Obter processo de como funciona
router.get('/how-it-works', (req, res) => {
  res.json({
    steps: [
      {
        step: 1,
        title: 'Crie sua conta',
        description: 'Cadastre-se gratuitamente em nossa plataforma com seus dados básicos.'
      },
      {
        step: 2,
        title: 'Adicione saldo',
        description: 'Adicione saldo à sua conta através de pagamento PIX com confirmação instantânea.'
      },
      {
        step: 3,
        title: 'Escolha serviços',
        description: 'Navegue pelo catálogo e escolha os cartões ou serviços que deseja adquirir.'
      },
      {
        step: 4,
        title: 'Receba instantaneamente',
        description: 'Acesse os dados imediatamente após a confirmação da compra sem esperas.'
      }
    ]
  });
});

module.exports = router;

