import faiss
import numpy as np
import os
import json
from config import settings

class VectorStore:
    def __init__(self):
        self.index_path = os.path.join(settings.VECTOR_STORE_DIR, "index.faiss")
        self.metadata_path = os.path.join(settings.VECTOR_STORE_DIR, "metadata.json")
        self.dimension = 1024 # Dimension for BAAI/bge-large-en-v1.5
        
        self.index = None
        self.metadata = [] # List to map faiss IDs to chunk metadata
        
        self.load_index()

    def load_index(self):
        if os.path.exists(self.index_path) and os.path.exists(self.metadata_path):
            self.index = faiss.read_index(self.index_path)
            with open(self.metadata_path, "r", encoding="utf-8") as f:
                self.metadata = json.load(f)
        else:
            self.index = faiss.IndexFlatL2(self.dimension)
            self.metadata = []

    def save_index(self):
        faiss.write_index(self.index, self.index_path)
        with open(self.metadata_path, "w", encoding="utf-8") as f:
            json.dump(self.metadata, f, ensure_ascii=False, indent=2)

    def add_chunks(self, chunks: list[dict], embeddings: list[list[float]]):
        if not chunks:
            return
            
        embeddings_np = np.array(embeddings).astype('float32')
        self.index.add(embeddings_np)
        self.metadata.extend(chunks)
        self.save_index()

    def remove_document(self, document_name: str):
        """
        FAISS doesn't support easy deletion for FlatL2, so we recreate the index
        without the specified document's vectors.
        """
        new_metadata = []
        indices_to_keep = []
        
        for i, meta in enumerate(self.metadata):
            if meta["document_name"] != document_name:
                new_metadata.append(meta)
                indices_to_keep.append(i)
                
        if len(new_metadata) == len(self.metadata):
            return # Document not found
            
        if not new_metadata:
            # Everything deleted
            self.index = faiss.IndexFlatL2(self.dimension)
            self.metadata = []
        else:
            # Recreate index
            old_index = self.index
            self.index = faiss.IndexFlatL2(self.dimension)
            self.metadata = []
            
            # Extract remaining vectors (requires some FAISS manipulation, 
            # for IndexFlatL2 we can reconstruct vectors)
            for i in indices_to_keep:
                vec = old_index.reconstruct(i)
                self.index.add(np.array([vec]))
                self.metadata.append(new_metadata[len(self.metadata)])
                
        self.save_index()

    def get_all_documents(self):
        docs = set()
        for meta in self.metadata:
            docs.add(meta["document_name"])
        return list(docs)

vector_store = VectorStore()
