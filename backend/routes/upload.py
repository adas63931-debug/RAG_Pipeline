from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import aiofiles
from config import settings
from rag.parser import parse_pdf
from rag.chunker import chunk_text
from rag.embedder import embedder
from rag.vector_store import vector_store
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    # Validation size (rough check since we read in chunks)
    file_path = os.path.join(settings.UPLOAD_DIR, file.filename)
    
    # Check if document already exists
    if file.filename in vector_store.get_all_documents():
        raise HTTPException(status_code=400, detail="Document already exists.")

    try:
        # Save file locally
        async with aiofiles.open(file_path, 'wb') as out_file:
            content = await file.read()
            if len(content) > settings.MAX_FILE_SIZE_MB * 1024 * 1024:
                raise HTTPException(status_code=400, detail=f"File exceeds maximum size of {settings.MAX_FILE_SIZE_MB}MB.")
            await out_file.write(content)
            
        # Parse PDF
        pages_data = parse_pdf(file_path)
        if not pages_data:
            os.remove(file_path)
            raise HTTPException(status_code=400, detail="The PDF is empty or could not be parsed.")
            
        # Chunk text
        chunks = chunk_text(pages_data, file.filename)
        
        # Embed chunks
        texts_to_embed = [chunk['text'] for chunk in chunks]
        embeddings = embedder.encode(texts_to_embed)
        
        # Store in FAISS
        vector_store.add_chunks(chunks, embeddings)
        
        return {"message": "Document uploaded and indexed successfully", "filename": file.filename}

    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error processing upload: {str(e)}")
        # Clean up file if it exists
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"An error occurred while processing the document: {str(e)}")
