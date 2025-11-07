from sentence_transformers import SentenceTransformer
import chromadb

MODEL_NAME = 'all-MiniLM-L6-v2'

_emb_model = None
_client = None
_collection = None


def _init():
    global _emb_model, _client, _collection
    if _emb_model is None:
        _emb_model = SentenceTransformer(MODEL_NAME)
    if _client is None:
        _client = chromadb.Client()
    if _collection is None:
        try:
            _collection = _client.get_collection('emails')
        except Exception:
            _collection = _cl