from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db, User
from datetime import datetime
import random
import string

affiliates_bp = Blueprint('affiliates', __name__)

@affiliates_bp.route('/join', methods=['POST'])
@jwt_required()
def join_affiliate_program():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Gerar código de afiliado
        affiliate_code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
        
        # Simular entrada no programa de afiliados
        affiliate_data = {
            'user_id': user.id,
            'affiliate_code': affiliate_code,
            'commission_rate': 0.15,  # 15%
            'status': 'active',
            'joined_at': datetime.now().isoformat()
        }
        
        return jsonify({
            'message': 'Bem-vindo ao programa de afiliados!',
            'affiliate_data': affiliate_data
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@affiliates_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def get_affiliate_dashboard():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Simular dados do dashboard de afiliado
        dashboard_data = {
            'affiliate_code': 'CCPIX' + str(user.id).zfill(4),
            'total_referrals': random.randint(5, 50),
            'total_earnings': round(random.uniform(100, 2000), 2),
            'pending_earnings': round(random.uniform(50, 500), 2),
            'commission_rate': 0.15,
            'this_month': {
                'referrals': random.randint(1, 10),
                'earnings': round(random.uniform(20, 300), 2)
            },
            'recent_referrals': [
                {
                    'id': 1,
                    'username': 'user***',
                    'commission': round(random.uniform(5, 50), 2),
                    'date': '2025-08-26T10:00:00Z'
                },
                {
                    'id': 2,
                    'username': 'user***',
                    'commission': round(random.uniform(5, 50), 2),
                    'date': '2025-08-25T15:30:00Z'
                }
            ]
        }
        
        return jsonify(dashboard_data), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@affiliates_bp.route('/withdraw', methods=['POST'])
@jwt_required()
def request_withdrawal():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        amount = data.get('amount')
        pix_key = data.get('pix_key')
        
        if not amount or not pix_key:
            return jsonify({'error': 'Valor e chave PIX são obrigatórios'}), 400
        
        if amount < 10:
            return jsonify({'error': 'Valor mínimo para saque é R$ 10,00'}), 400
        
        # Simular solicitação de saque
        withdrawal_data = {
            'id': random.randint(1000, 9999),
            'amount': amount,
            'pix_key': pix_key,
            'status': 'pending',
            'requested_at': datetime.now().isoformat(),
            'estimated_completion': '2025-08-26T18:00:00Z'
        }
        
        return jsonify({
            'message': 'Solicitação de saque enviada com sucesso',
            'withdrawal': withdrawal_data
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

