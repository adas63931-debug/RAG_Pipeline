from rag.vector_store import vector_store
from rag.embedder import embedder
import numpy as np

def retrieve_context(query: str, top_k: int = 5) -> list[dict]:
    if vector_store.index.ntotal == 0:
        return []
        
    query_embedding = embedder.encode([query])[0]
    query_embedding_np = np.array([query_embedding]).astype('float32')
    
    distances, indices = vector_store.index.search(query_embedding_np, min(top_k, vector_store.index.ntotal))
    
    retrieved_chunks = []
    for i in indices[0]:
        if i != -1 and i < len(vector_store.metadata):
            retrieved_chunks.append(vector_store.metadata[i])
            
    return retrieved_chunks
