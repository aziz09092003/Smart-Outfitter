from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from recommendation_engine import RecommendationEngine

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Initialize recommendation engine
recommender = RecommendationEngine()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'OK',
        'message': 'AI Engine is running'
    })

@app.route('/recommend', methods=['POST'])
def recommend():
    """
    Get outfit recommendation based on user context and wardrobe
    
    Expected JSON body:
    {
        "gender": "male" | "female",
        "mood": "happy" | "sad" | "relaxed" | "excited" | "professional",
        "event": "office" | "party" | "casual" | "date" | "formal",
        "favoriteColor": "#hexcolor",
        "weather": {
            "temp": 25,
            "condition": "Clear" | "Rain" | "Snow" | "Cloudy"
        },
        "wardrobe": [
            {
                "id": "item_id",
                "category": "top" | "bottom" | "shoes" | "accessory" | "outerwear",
                "imageUrl": "url",
                "color": "#hexcolor",
                "season": "summer" | "winter" | "spring" | "fall",
                "style": "casual" | "formal" | "sporty"
            }
        ]
    }
    """
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['gender', 'mood', 'event', 'wardrobe']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        if not data['wardrobe'] or len(data['wardrobe']) == 0:
            return jsonify({'error': 'Wardrobe is empty'}), 400
        
        # Get recommendation
        recommendation = recommender.get_recommendation(
            gender=data['gender'],
            mood=data['mood'],
            event=data['event'],
            favorite_color=data.get('favoriteColor', '#000000'),
            weather=data.get('weather', None),
            wardrobe=data['wardrobe']
        )
        
        return jsonify(recommendation), 200
        
    except Exception as e:
        app.logger.error(f'Error in recommendation: {str(e)}')
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    debug = os.getenv('FLASK_DEBUG', 'False').lower() == 'true'
    
    print(f'🤖 AI Engine starting on port {port}')
    print(f'🔧 Debug mode: {debug}')
    
    app.run(host='0.0.0.0', port=port, debug=debug)
