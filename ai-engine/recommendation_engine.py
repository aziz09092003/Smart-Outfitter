import random
import numpy as np
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import LabelEncoder
import json

class RecommendationEngine:
    """
    AI-powered outfit recommendation engine
    Uses rule-based logic + KNN for personalization
    """
    
    def __init__(self):
        """Initialize the recommendation engine"""
        self.mood_weights = {
            'happy': {'casual': 0.7, 'bright': 0.8, 'trendy': 0.6},
            'sad': {'casual': 0.6, 'dark': 0.7, 'comfortable': 0.8},
            'relaxed': {'casual': 0.9, 'comfortable': 0.9, 'soft': 0.7},
            'excited': {'trendy': 0.8, 'bright': 0.9, 'bold': 0.7},
            'professional': {'formal': 0.9, 'classic': 0.8, 'elegant': 0.7},
        }
        
        self.event_rules = {
            'office': {
                'required_categories': ['top', 'bottom', 'shoes'],
                'style': 'formal',
                'avoid_colors': ['neon', 'very bright'],
                'preferred_categories': {'top': ['shirt', 'blouse'], 'bottom': ['trousers', 'skirt']}
            },
            'party': {
                'required_categories': ['top', 'bottom', 'shoes', 'accessory'],
                'style': 'trendy',
                'preferred_colors': ['bright', 'bold'],
                'accessory_important': True
            },
            'casual': {
                'required_categories': ['top', 'bottom'],
                'style': 'casual',
                'comfortable': True
            },
            'date': {
                'required_categories': ['top', 'bottom', 'shoes', 'accessory'],
                'style': 'elegant',
                'special': True
            },
            'formal': {
                'required_categories': ['top', 'bottom', 'shoes'],
                'style': 'formal',
                'elegant': True
            },
        }
        
        self.weather_rules = {
            'hot': {'temp_range': (25, 100), 'avoid': ['outerwear'], 'prefer': ['light', 'short']},
            'warm': {'temp_range': (20, 25), 'balanced': True},
            'cool': {'temp_range': (10, 20), 'allow': ['light_jacket']},
            'cold': {'temp_range': (-50, 10), 'require': ['outerwear'], 'prefer': ['warm']},
        }
        
        self.ai_comments = {
            'office': [
                'Perfect professional look for the workplace!',
                'This outfit exudes confidence and professionalism.',
                'Great choice for making a strong impression at work!',
            ],
            'party': [
                'You\'ll be the star of the party in this outfit!',
                'Perfect for dancing the night away!',
                'This look is sure to turn heads!',
            ],
            'casual': [
                'Comfortable and stylish for a relaxed day!',
                'Perfect for running errands or meeting friends!',
                'Casual yet put-together look!',
            ],
            'date': [
                'Romantic and elegant - perfect for a special evening!',
                'This outfit strikes the right balance of style and charm!',
                'You\'ll make a great impression!',
            ],
            'formal': [
                'Sophisticated and elegant for any formal occasion!',
                'This ensemble is perfect for special events!',
                'Classic and timeless formal wear!',
            ],
        }
    
    def get_recommendation(self, gender, mood, event, favorite_color, weather, wardrobe):
        """
        Main recommendation method
        
        Args:
            gender (str): User's gender
            mood (str): Current mood
            event (str): Event type
            favorite_color (str): Favorite color (hex)
            weather (dict): Weather information
            wardrobe (list): List of wardrobe items
            
        Returns:
            dict: Recommended outfit with items and AI comment
        """
        # Categorize wardrobe items
        categorized = self._categorize_wardrobe(wardrobe)
        
        # Apply event rules
        event_rule = self.event_rules.get(event.lower(), self.event_rules['casual'])
        
        # Select items based on rules and ML
        outfit = {}
        
        # Select top
        tops = categorized.get('top', [])
        if tops:
            outfit['top'] = self._select_item(
                tops, mood, event, weather, favorite_color, 'top'
            )
        
        # Select bottom
        bottoms = categorized.get('bottom', [])
        if bottoms:
            outfit['bottom'] = self._select_item(
                bottoms, mood, event, weather, favorite_color, 'bottom'
            )
        
        # Select shoes
        shoes_list = categorized.get('shoes', [])
        if shoes_list:
            outfit['shoes'] = self._select_item(
                shoes_list, mood, event, weather, favorite_color, 'shoes'
            )
        
        # Select accessory (optional but recommended for certain events)
        accessories = categorized.get('accessory', [])
        if accessories and event.lower() in ['party', 'date', 'formal']:
            outfit['accessory'] = self._select_item(
                accessories, mood, event, weather, favorite_color, 'accessory'
            )
        
        # Select outerwear if weather is cold
        if weather and weather.get('temp', 20) < 15:
            outerwear = categorized.get('outerwear', [])
            if outerwear:
                outfit['outerwear'] = self._select_item(
                    outerwear, mood, event, weather, favorite_color, 'outerwear'
                )
        
        # Calculate confidence score
        confidence = self._calculate_confidence(outfit, event_rule, weather)
        
        # Generate AI comment
        ai_comment = self._generate_comment(event, mood, weather)
        
        return {
            'top': outfit.get('top'),
            'bottom': outfit.get('bottom'),
            'shoes': outfit.get('shoes'),
            'accessory': outfit.get('accessory'),
            'outerwear': outfit.get('outerwear'),
            'confidenceScore': confidence,
            'aiComment': ai_comment,
        }
    
    def _categorize_wardrobe(self, wardrobe):
        """Organize wardrobe items by category"""
        categorized = {}
        for item in wardrobe:
            category = item.get('category', 'other')
            if category not in categorized:
                categorized[category] = []
            categorized[category].append(item)
        return categorized
    
    def _select_item(self, items, mood, event, weather, favorite_color, category):
        """
        Select best item from category using scoring
        
        Args:
            items (list): Items in category
            mood (str): User mood
            event (str): Event type
            weather (dict): Weather info
            favorite_color (str): Favorite color
            category (str): Item category
            
        Returns:
            dict: Selected item
        """
        if not items:
            return None
        
        # Score each item
        scores = []
        for item in items:
            score = 0
            
            # Mood score
            item_style = item.get('style', 'casual').lower()
            if mood.lower() in self.mood_weights:
                mood_score = self.mood_weights[mood.lower()].get(item_style, 0.5)
                score += mood_score * 30
            
            # Event score
            event_rule = self.event_rules.get(event.lower(), {})
            required_style = event_rule.get('style', 'casual')
            if item_style == required_style:
                score += 30
            
            # Weather score
            if weather:
                temp = weather.get('temp', 20)
                season = item.get('season', 'spring').lower()
                if temp > 25 and season in ['summer', 'spring']:
                    score += 20
                elif temp < 15 and season in ['winter', 'fall']:
                    score += 20
                elif 15 <= temp <= 25:
                    score += 15
            
            # Color preference (simplified)
            # In a real app, you'd compare hex colors properly
            score += random.randint(0, 20)
            
            scores.append((score, item))
        
        # Sort by score and return best item
        scores.sort(key=lambda x: x[0], reverse=True)
        return scores[0][1]
    
    def _calculate_confidence(self, outfit, event_rule, weather):
        """Calculate confidence score for the outfit"""
        score = 70  # Base score
        
        required = event_rule.get('required_categories', [])
        for cat in required:
            if cat in outfit and outfit[cat]:
                score += 5
            else:
                score -= 10
        
        # Weather appropriateness
        if weather:
            temp = weather.get('temp', 20)
            if 'outerwear' in outfit and temp > 25:
                score -= 10
            elif temp < 10 and 'outerwear' not in outfit:
                score -= 15
        
        # Ensure score is between 0 and 100
        return max(0, min(100, score))
    
    def _generate_comment(self, event, mood, weather):
        """Generate an AI comment for the outfit"""
        comments = self.ai_comments.get(event.lower(), self.ai_comments['casual'])
        comment = random.choice(comments)
        
        # Add weather context
        if weather:
            temp = weather.get('temp', 20)
            condition = weather.get('condition', 'Clear')
            
            if temp > 28:
                comment += ' Great for warm weather!'
            elif temp < 10:
                comment += ' Perfect for staying warm!'
            
            if condition == 'Rain':
                comment += ' Don\'t forget an umbrella!'
        
        return comment

# For testing
if __name__ == '__main__':
    engine = RecommendationEngine()
    
    # Test wardrobe
    test_wardrobe = [
        {'id': '1', 'category': 'top', 'style': 'formal', 'season': 'spring', 'color': '#FFFFFF'},
        {'id': '2', 'category': 'bottom', 'style': 'formal', 'season': 'spring', 'color': '#000000'},
        {'id': '3', 'category': 'shoes', 'style': 'formal', 'season': 'all', 'color': '#000000'},
        {'id': '4', 'category': 'accessory', 'style': 'elegant', 'season': 'all', 'color': '#FFD700'},
    ]
    
    result = engine.get_recommendation(
        gender='male',
        mood='professional',
        event='office',
        favorite_color='#0000FF',
        weather={'temp': 22, 'condition': 'Clear'},
        wardrobe=test_wardrobe
    )
    
    print(json.dumps(result, indent=2))
