from flask import Blueprint, jsonify
import random

general_bp = Blueprint('general', __name__)

@general_bp.route('/statistics', methods=['GET'])
def get_statistics():
    try:
        stats = {
            'users': {
                'total': random.randint(15000, 20000),
                'active_now': random.randint(150, 200)
            },
            'cards': {
                'total': random.randint(3000, 5000),
                'available': random.randint(2500, 4500),
                'stock_percentage': random.randint(75, 95)
            },
            'consultations': {
                'total': random.randint(50000, 100000)
            },
            'approval_rate': 98.7,
            'satisfaction_rate': 98
        }
        
        return jsonify(stats), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@general_bp.route('/testimonials', methods=['GET'])
def get_testimonials():
    try:
        testimonials = [
            {
                'id': 1,
                'name': 'Marcos L.',
                'avatar': 'ML',
                'rating': 5,
                'comment': 'Nunca vi um sistema tão completo e fácil de usar. As consultas são rápidas e precisas, e o suporte é extremamente eficiente. Recomendo a todos os profissionais da área.',
                'date': '2023-12-15',
                'verified': True
            },
            {
                'id': 2,
                'name': 'Ana S.',
                'avatar': 'AS',
                'rating': 5,
                'comment': 'Excelente plataforma! Os cartões sempre chegam rapidamente e com saldo verificado. O programa de afiliados é muito vantajoso.',
                'date': '2024-01-20',
                'verified': True
            },
            {
                'id': 3,
                'name': 'Carlos R.',
                'avatar': 'CR',
                'rating': 5,
                'comment': 'Uso há mais de 1 ano e nunca tive problemas. Suporte sempre disponível e pagamentos via PIX são instantâneos.',
                'date': '2024-02-10',
                'verified': True
            }
        ]
        
        return jsonify(testimonials), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@general_bp.route('/affiliate-stats', methods=['GET'])
def get_affiliate_stats():
    try:
        stats = {
            'total_affiliates': random.randint(500, 700),
            'total_commissions_paid': round(random.uniform(150000, 200000), 2),
            'max_commission_rate': 30,
            'total_withdrawals': random.randint(1000, 1500)
        }
        
        return jsonify(stats), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@general_bp.route('/services', methods=['GET'])
def get_services():
    try:
        services = [
            {
                'id': 1,
                'name': 'Cartões Premium',
                'description': 'Cartões de diversos tipos e bandeiras com entrega imediata após pagamento.',
                'features': [
                    'Cartões básicos, full e consultáveis',
                    'Diversas bandeiras disponíveis',
                    'Entrega automatizada após pagamento',
                    'Saldo verificado e garantido'
                ],
                'icon': 'credit-card'
            },
            {
                'id': 2,
                'name': 'Consultas Detalhadas',
                'description': 'Sistema completo de consultas de cartões e dados, com resultados em tempo real.',
                'features': [
                    'Identificação de BINs automática',
                    'Verificação de saldos e limites',
                    'Relatórios detalhados',
                    'Consultas ilimitadas com planos premium'
                ],
                'icon': 'search'
            },
            {
                'id': 3,
                'name': 'Método Elite',
                'description': 'Sistema exclusivo de virada de saldo com alta taxa de conversão e aprovação.',
                'features': [
                    '98% de taxa de aprovação',
                    'Receba PIX em até 15 minutos',
                    'Alta taxa de conversão (85%)',
                    'Suporte VIP personalizado'
                ],
                'icon': 'crown',
                'vip': True
            }
        ]
        
        return jsonify(services), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@general_bp.route('/how-it-works', methods=['GET'])
def get_how_it_works():
    try:
        steps = [
            {
                'step': 1,
                'title': 'Crie sua conta',
                'description': 'Cadastre-se gratuitamente em nossa plataforma com seus dados básicos.',
                'icon': 'users'
            },
            {
                'step': 2,
                'title': 'Adicione saldo',
                'description': 'Adicione saldo à sua conta através de pagamento PIX com confirmação instantânea.',
                'icon': 'credit-card'
            },
            {
                'step': 3,
                'title': 'Escolha serviços',
                'description': 'Navegue pelo catálogo e escolha os cartões ou serviços que deseja adquirir.',
                'icon': 'search'
            },
            {
                'step': 4,
                'title': 'Receba instantaneamente',
                'description': 'Acesse os dados imediatamente após a confirmação da compra sem esperas.',
                'icon': 'check-circle'
            }
        ]
        
        return jsonify(steps), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@general_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': '2025-08-26T12:00:00Z',
        'version': '1.0.0'
    }), 200

