from config import settings
import uuid

def chunk_text(pages_data: list[dict], document_name: str) -> list[dict]:
    """
    Splits text into chunks of specified size and overlap.
    Preserves document name and page number.
    """
    chunks = []
    chunk_size = settings.CHUNK_SIZE
    chunk_overlap = settings.CHUNK_OVERLAP

    for page in pages_data:
        text = page["text"]
        page_num = page["page_number"]
        
        start = 0
        while start < len(text):
            end = start + chunk_size
            chunk_text = text[start:end]
            
            chunks.append({
                "chunk_id": str(uuid.uuid4()),
                "document_name": document_name,
                "page_number": page_num,
                "text": chunk_text
            })
            
            start += (chunk_size - chunk_overlap)

    return chunks
