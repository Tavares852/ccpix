from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db, User
from datetime import datetime
import random

consultations_bp = Blueprint('consultations', __name__)

@consultations_bp.route('/bin', methods=['POST'])
@jwt_required()
def consult_bin():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        bin_number = data.get('bin_number')
        
        if not bin_number:
            return jsonify({'error': 'Número BIN é obrigatório'}), 400
        
        if len(bin_number) < 6:
            return jsonify({'error': 'BIN deve ter pelo menos 6 dígitos'}), 400
        
        # Simular consulta BIN
        bin_info = {
            'bin': bin_number,
            'brand': random.choice(['Visa', 'Mastercard', 'American Express']),
            'type': random.choice(['Debit', 'Credit']),
            'level': random.choice(['Classic', 'Gold', 'Platinum']),
            'bank': random.choice(['Banco do Brasil', 'Itaú', 'Bradesco', 'Santander']),
            'country': 'Brazil',
            'country_code': 'BR',
            'consulted_at': datetime.now().isoformat()
        }
        
        return jsonify({
            'message': 'Consulta BIN realizada com sucesso',
            'result': bin_info
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@consultations_bp.route('/balance', methods=['POST'])
@jwt_required()
def consult_balance():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        card_number = data.get('card_number')
        
        if not card_number:
            return jsonify({'error': 'Número do cartão é obrigatório'}), 400
        
        # Simular consulta de saldo
        balance_info = {
            'card_number': card_number[:4] + ' **** **** ' + card_number[-4:],
            'balance': round(random.uniform(0, 5000), 2),
            'status': random.choice(['Active', 'Blocked', 'Expired']),
            'last_transaction': datetime.now().isoformat(),
            'consulted_at': datetime.now().isoformat()
        }
        
        return jsonify({
            'message': 'Consulta de saldo realizada com sucesso',
            'result': balance_info
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@consultations_bp.route('/history', methods=['GET'])
@jwt_required()
def get_consultation_history():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Simular histórico de consultas
        history = [
            {
                'id': 1,
                'type': 'BIN',
                'query': '453211',
                'result': 'Visa Classic - Banco do Brasil',
                'date': '2025-08-26T10:30:00Z'
            },
            {
                'id': 2,
                'type': 'Balance',
                'query': '4532 **** **** 1234',
                'result': 'R$ 1,250.00 - Active',
                'date': '2025-08-26T09:15:00Z'
            }
        ]
        
        return jsonify(history), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

