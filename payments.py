from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db, User
from datetime import datetime
import random

payments_bp = Blueprint('payments', __name__)

@payments_bp.route('/add_balance', methods=['POST'])
@jwt_required()
def add_balance():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        amount = data.get('amount')
        
        if not amount or amount <= 0:
            return jsonify({'error': 'Valor deve ser maior que zero'}), 400
        
        # Simular geração de PIX
        pix_data = {
            'payment_id': f'PIX{random.randint(100000, 999999)}',
            'amount': amount,
            'pix_code': f'00020126580014BR.GOV.BCB.PIX0136{random.randint(10000000, 99999999)}-{random.randint(1000, 9999)}-{random.randint(1000, 9999)}-{random.randint(1000, 9999)}-{random.randint(100000000000, 999999999999)}5204000053039865802BR5925CCPIX PAGAMENTOS LTDA6009SAO PAULO62070503***6304',
            'qr_code': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            'expires_at': '2025-08-26T18:00:00Z',
            'status': 'pending'
        }
        
        return jsonify({
            'message': 'PIX gerado com sucesso',
            'payment': pix_data
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@payments_bp.route('/status/<payment_id>', methods=['GET'])
@jwt_required()
def get_payment_status(payment_id):
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Simular status do pagamento
        status_data = {
            'payment_id': payment_id,
            'status': random.choice(['pending', 'completed', 'expired']),
            'amount': round(random.uniform(10, 500), 2),
            'created_at': '2025-08-26T12:00:00Z',
            'updated_at': datetime.now().isoformat()
        }
        
        # Se pagamento foi completado, simular adição de saldo
        if status_data['status'] == 'completed':
            user.balance += status_data['amount']
            db.session.commit()
        
        return jsonify(status_data), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@payments_bp.route('/balance', methods=['GET'])
@jwt_required()
def get_balance():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        return jsonify({
            'balance': user.balance,
            'currency': 'BRL'
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@payments_bp.route('/history', methods=['GET'])
@jwt_required()
def get_payment_history():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Simular histórico de pagamentos
        history = [
            {
                'id': 1,
                'type': 'deposit',
                'amount': 100.00,
                'description': 'Depósito via PIX',
                'status': 'completed',
                'date': '2025-08-26T10:00:00Z'
            },
            {
                'id': 2,
                'type': 'purchase',
                'amount': -25.00,
                'description': 'Compra de cartão Visa Full',
                'status': 'completed',
                'date': '2025-08-26T11:30:00Z'
            }
        ]
        
        return jsonify(history), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

