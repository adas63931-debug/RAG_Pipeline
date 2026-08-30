from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from rag.retriever import retrieve_context
from rag.llm import llm
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

class ChatRequest(BaseModel):
    question: str

class Source(BaseModel):
    document: str
    page: int

class ChatResponse(BaseModel):
    answer: str
    sources: list[Source]

@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        if not request.question.strip():
            raise HTTPException(status_code=400, detail="Question cannot be empty.")
            
        # Retrieve relevant chunks
        retrieved_chunks = retrieve_context(request.question)
        
        # Generate answer using LLM
        answer = llm.generate_answer(request.question, retrieved_chunks)
        
        # Deduplicate sources
        unique_sources = []
        seen = set()
        for chunk in retrieved_chunks:
            source_key = (chunk["document_name"], chunk["page_number"])
            if source_key not in seen:
                seen.add(source_key)
                unique_sources.append(Source(
                    document=chunk["document_name"],
                    page=chunk["page_number"]
                ))
                
        # If the LLM indicates no answer, we might want to clear sources
        if answer == "The uploaded documents do not contain enough information to answer this question.":
            unique_sources = []
            
        return ChatResponse(answer=answer, sources=unique_sources)
        
    except ValueError as ve:
        raise HTTPException(status_code=500, detail=str(ve))
    except Exception as e:
        logger.error(f"Chat error: {str(e)}")
        raise HTTPException(status_code=500, detail="An error occurred during chat processing.")
