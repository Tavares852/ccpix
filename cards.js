const express = require('express');
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Listar todos os cartões disponíveis
router.get('/', (req, res) => {
  const { type, brand } = req.query;
  let query = 'SELECT * FROM cards WHERE status = "available"';
  const params = [];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }

  if (brand) {
    query += ' AND brand = ?';
    params.push(brand);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, cards) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    // Mascarar números dos cartões para segurança
    const maskedCards = cards.map(card => ({
      ...card,
      number: card.number.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 **** **** $4'),
      cvv: '***'
    }));

    res.json(maskedCards);
  });
});

// Obter detalhes de um cartão específico
router.get('/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM cards WHERE id = ? AND status = "available"', [id], (err, card) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!card) {
      return res.status(404).json({ error: 'Cartão não encontrado' });
    }

    // Mascarar dados sensíveis
    const maskedCard = {
      ...card,
      number: card.number.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 **** **** $4'),
      cvv: '***'
    };

    res.json(maskedCard);
  });
});

// Comprar um cartão
router.post('/purchase', authenticateToken, (req, res) => {
  const { card_id } = req.body;
  const user_id = req.user.userId;

  if (!card_id) {
    return res.status(400).json({ error: 'ID do cartão é obrigatório' });
  }

  // Verificar se o cartão existe e está disponível
  db.get('SELECT * FROM cards WHERE id = ? AND status = "available"', [card_id], (err, card) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    if (!card) {
      return res.status(404).json({ error: 'Cartão não encontrado ou não disponível' });
    }

    // Verificar saldo do usuário
    db.get('SELECT balance FROM users WHERE id = ?', [user_id], (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      const cardPrice = getCardPrice(card.type);
      
      if (user.balance < cardPrice) {
        return res.status(400).json({ error: 'Saldo insuficiente' });
      }

      // Iniciar transação
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');

        // Atualizar status do cartão
        db.run('UPDATE cards SET status = "sold" WHERE id = ?', [card_id], function(err) {
          if (err) {
            db.run('ROLLBACK');
            return res.status(500).json({ error: 'Erro ao processar compra' });
          }

          // Debitar saldo do usuário
          db.run('UPDATE users SET balance = balance - ? WHERE id = ?', [cardPrice, user_id], function(err) {
            if (err) {
              db.run('ROLLBACK');
              return res.status(500).json({ error: 'Erro ao processar compra' });
            }

            // Registrar compra
            db.run('INSERT INTO purchases (user_id, card_id, amount, status) VALUES (?, ?, ?, "completed")', 
              [user_id, card_id, cardPrice], function(err) {
                if (err) {
                  db.run('ROLLBACK');
                  return res.status(500).json({ error: 'Erro ao registrar compra' });
                }

                db.run('COMMIT');

                // Retornar dados completos do cartão para o comprador
                res.json({
                  message: 'Compra realizada com sucesso',
                  purchase_id: this.lastID,
                  card: {
                    id: card.id,
                    type: card.type,
                    brand: card.brand,
                    number: card.number,
                    cvv: card.cvv,
                    expiry: card.expiry,
                    balance: card.balance
                  },
                  amount_paid: cardPrice
                });
              }
            );
          });
        });
      });
    });
  });
});

// Função auxiliar para calcular preço do cartão
function getCardPrice(type) {
  const prices = {
    'básico': 50.00,
    'full': 150.00,
    'consultável': 200.00
  };
  return prices[type] || 100.00;
}

// Obter estatísticas de cartões
router.get('/stats/overview', (req, res) => {
  db.all(`
    SELECT 
      COUNT(*) as total_cards,
      COUNT(CASE WHEN status = 'available' THEN 1 END) as available_cards,
      COUNT(CASE WHEN status = 'sold' THEN 1 END) as sold_cards,
      type,
      COUNT(*) as count_by_type
    FROM cards 
    GROUP BY type
  `, (err, stats) => {
    if (err) {
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }

    db.get('SELECT COUNT(*) as total FROM cards', (err, total) => {
      if (err) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
      }

      db.get('SELECT COUNT(*) as available FROM cards WHERE status = "available"', (err, available) => {
        if (err) {
          return res.status(500).json({ error: 'Erro interno do servidor' });
        }

        const availability_percentage = total.total > 0 ? Math.round((available.available / total.total) * 100) : 0;

        res.json({
          total_cards: total.total,
          available_cards: available.available,
          availability_percentage,
          types: stats
        });
      });
    });
  });
});

module.exports = router;

