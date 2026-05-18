from datetime import datetime
from flask import Blueprint, request, jsonify
from backend.models import Service

services_bp = Blueprint('services', __name__)

@services_bp.route('/services', methods=['GET'])
def list_services():
    """List services with optional filters and pagination."""
    filters = {}
    search = request.args.get('search')
    category = request.args.get('category')
    subcategory = request.args.get('subcategory')
    location = request.args.get('location')
    min_price = request.args.get('minPrice')
    max_price = request.args.get('maxPrice')
    min_rating = request.args.get('minRating')
    availability = request.args.get('availability')
    min_experience = request.args.get('minExperience')
    sort_by = request.args.get('sortBy')

    if search:
        filters['search'] = search
    if category:
        filters['category'] = category
    if subcategory:
        filters['subcategory'] = subcategory
    if location:
        filters['location'] = location
    if min_price:
        filters['min_price'] = min_price
    if max_price:
        filters['max_price'] = max_price
    if min_rating:
        filters['min_rating'] = min_rating
    if availability:
        filters['availability'] = availability
    if min_experience:
        filters['min_experience'] = min_experience

    try:
        page = int(request.args.get('page', 1))
        limit = int(request.args.get('limit', 24))
    except ValueError:
        return jsonify({'success': False, 'message': 'Invalid pagination parameters'}), 400

    services, total = Service.find_all(filters=filters, sort_by=sort_by, page=page, limit=limit)
    return jsonify({
        'success': True,
        'services': [Service.to_dict(service) for service in services],
        'total': total,
        'page': page,
        'limit': limit
    }), 200

@services_bp.route('/services/<service_id>', methods=['GET'])
def get_service(service_id):
    """Get a single service by ID."""
    try:
        service = Service.find_by_id(service_id)
    except Exception as exc:
        return jsonify({'success': False, 'message': str(exc)}), 400

    if not service:
        return jsonify({'success': False, 'message': 'Service not found'}), 404

    return jsonify({
        'success': True,
        'service': Service.to_dict(service)
    }), 200

@services_bp.route('/services/<service_id>/reviews', methods=['POST'])
def add_service_review(service_id):
    data = request.get_json() or {}
    customer_name = data.get('customerName') or data.get('customer_name') or 'Anonymous'
    rating = data.get('rating')
    comment = data.get('comment')
    date = data.get('date') or datetime.utcnow().strftime('%Y-%m-%d')

    if not comment or rating is None:
        return jsonify({'success': False, 'message': 'Rating and comment are required'}), 400

    if not isinstance(rating, (int, float)) or not (1 <= int(rating) <= 5):
        return jsonify({'success': False, 'message': 'Rating must be an integer between 1 and 5'}), 400

    review = {
        'customer_name': customer_name,
        'rating': int(rating),
        'comment': comment,
        'date': date
    }

    try:
        updated_service = Service.add_review(service_id, review)
    except ValueError as exc:
        return jsonify({'success': False, 'message': str(exc)}), 404
    except Exception as exc:
        return jsonify({'success': False, 'message': str(exc)}), 400

    return jsonify({
        'success': True,
        'service': Service.to_dict(updated_service)
    }), 200
