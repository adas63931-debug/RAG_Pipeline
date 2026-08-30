from fastapi import APIRouter, HTTPException
from rag.vector_store import vector_store
from config import settings
import os

router = APIRouter()

@router.get("/")
async def list_documents():
    docs = vector_store.get_all_documents()
    return {"documents": docs}

@router.delete("/{document_name}")
async def delete_document(document_name: str):
    docs = vector_store.get_all_documents()
    if document_name not in docs:
        raise HTTPException(status_code=404, detail="Document not found")
        
    # Remove from vector store
    vector_store.remove_document(document_name)
    
    # Remove physical file
    file_path = os.path.join(settings.UPLOAD_DIR, document_name)
    if os.path.exists(file_path):
        os.remove(file_path)
        
    return {"message": f"Document '{document_name}' deleted successfully"}
