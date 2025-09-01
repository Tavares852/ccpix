from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user import db, User
from datetime import datetime

cards_bp = Blueprint('cards', __name__)

# Dados simulados de cartões
SAMPLE_CARDS = [
    {
        'id': 1,
        'type': 'full',
        'brand': 'Visa',
        'number': '4532 **** **** 9012',
        'cvv': '***',
        'expiry': '12/26',
        'balance': 1500.00,
        'price': 25.00,
        'status': 'available',
        'created_at': '2025-08-26 03:48:48'
    },
    {
        'id': 2,
        'type': 'consultável',
        'brand': 'Mastercard',
        'number': '5555 **** **** 9012',
        'cvv': '***',
        'expiry': '11/25',
        'balance': 2300.50,
        'price': 15.00,
        'status': 'available',
        'created_at': '2025-08-26 03:48:48'
    },
    {
        'id': 3,
        'type': 'básico',
        'brand': 'Visa',
        'number': '4111 **** **** 9012',
        'cvv': '***',
        'expiry': '10/27',
        'balance': 850.75,
        'price': 10.00,
        'status': 'available',
        'created_at': '2025-08-26 03:48:48'
    },
    {
        'id': 4,
        'type': 'full',
        'brand': 'American Express',
        'number': '3782 **** **** 9012',
        'cvv': '***',
        'expiry': '09/26',
        'balance': 3200.00,
        'price': 35.00,
        'status': 'available',
        'created_at': '2025-08-26 03:48:48'
    },
    {
        'id': 5,
        'type': 'consultável',
        'brand': 'Visa',
        'number': '4000 **** **** 9012',
        'cvv': '***',
        'expiry': '08/25',
        'balance': 1750.25,
        'price': 18.00,
        'status': 'available',
        'created_at': '2025-08-26 03:48:48'
    }
]

@cards_bp.route('', methods=['GET'])
def get_cards():
    try:
        card_type = request.args.get('type')
        brand = request.args.get('brand')
        
        cards = SAMPLE_CARDS.copy()
        
        if card_type:
            cards = [card for card in cards if card['type'].lower() == card_type.lower()]
        
        if brand:
            cards = [card for card in cards if card['brand'].lower() == brand.lower()]
        
        return jsonify(cards), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@cards_bp.route('/<int:card_id>', methods=['GET'])
def get_card(card_id):
    try:
        card = next((card for card in SAMPLE_CARDS if card['id'] == card_id), None)
        
        if not card:
            return jsonify({'error': 'Cartão não encontrado'}), 404
        
        return jsonify(card), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

@cards_bp.route('/purchase', methods=['POST'])
@jwt_required()
def purchase_card():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        card_id = data.get('card_id')
        
        if not card_id:
            return jsonify({'error': 'ID do cartão é obrigatório'}), 400
        
        card = next((card for card in SAMPLE_CARDS if card['id'] == card_id), None)
        
        if not card:
            return jsonify({'error': 'Cartão não encontrado'}), 404
        
        if card['status'] != 'available':
            return jsonify({'error': 'Cartão não disponível'}), 400
        
        if user.balance < card['price']:
            return jsonify({'error': 'Saldo insuficiente'}), 400
        
        # Simular compra
        user.balance -= card['price']
        db.session.commit()
        
        # Retornar dados completos do cartão (simulado)
        full_card_data = {
            'id': card['id'],
            'type': card['type'],
            'brand': card['brand'],
            'number': '4532 1234 5678 9012',  # Número completo simulado
            'cvv': '123',
            'expiry': card['expiry'],
            'balance': card['balance'],
            'purchase_date': datetime.now().isoformat(),
            'status': 'purchased'
        }
        
        return jsonify({
            'message': 'Cartão comprado com sucesso',
            'card': full_card_data,
            'remaining_balance': user.balance
        }), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro interno do servidor'}), 500

