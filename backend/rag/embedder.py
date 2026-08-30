from sentence_transformers import SentenceTransformer
from config import settings

class Embedder:
    def __init__(self):
        # Load the model specified in settings
        self.model = SentenceTransformer(settings.EMBEDDING_MODEL)
    
    def encode(self, texts: list[str]) -> list[list[float]]:
        """
        Encodes a list of texts into embeddings.
        Returns a list of lists of floats.
        """
        embeddings = self.model.encode(texts, convert_to_numpy=True)
        return embeddings.tolist()

# Singleton instance
embedder = Embedder()
