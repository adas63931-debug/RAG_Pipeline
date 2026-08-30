import os
from groq import Groq
from config import settings
from rag.prompts import RAG_SYSTEM_PROMPT, build_context_string

class LLM:
    def __init__(self):
        # Initialize Groq client only when needed to avoid startup errors if key is missing
        self.client = None
        self.model = "llama-3.1-8b-instant"

    def get_client(self):
        if not self.client:
            api_key = settings.GROQ_API_KEY
            if not api_key:
                raise ValueError("GROQ_API_KEY environment variable is not set.")
            self.client = Groq(api_key=api_key)
        return self.client

    def generate_answer(self, query: str, retrieved_chunks: list[dict]) -> str:
        if not retrieved_chunks:
            return "The uploaded documents do not contain enough information to answer this question."
            
        context = build_context_string(retrieved_chunks)
        prompt = f"Context:\n{context}\n\nQuestion: {query}"
        
        client = self.get_client()
        
        completion = client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": RAG_SYSTEM_PROMPT},
                {"role": "user", "content": prompt}
            ],
            temperature=0.0, # Deterministic answers
            max_tokens=1024,
        )
        
        return completion.choices[0].message.content

llm = LLM()
