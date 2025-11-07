from transformers import pipeline

# Use zero-shot classification model (runs locally)
classifier = pipeline('zero-shot-classification', model='facebook/bart-large-mnli')

LABELS = [
    'meeting_request',
    'thank_you',
    'follow_up',
    'support_query',
    'complaint',
    'general'
]

def classify_intent(text: str) -> str:
    if not text:
        return 'general'
    try:
        out = classifier(text, LABELS)
        # pipeline returns labels sorted by score
        return out['labels'][0]
    except Exception as e:
        print('Intent classification error:', e)
        return 'general'