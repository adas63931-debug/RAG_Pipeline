import fitz  # PyMuPDF

def parse_pdf(file_path: str) -> list[dict]:
    """
    Parses a PDF file and extracts text page by page.
    Ignores empty pages.
    Returns a list of dictionaries containing page number and text.
    """
    doc = fitz.open(file_path)
    pages_data = []

    for page_num in range(len(doc)):
        page = doc[page_num]
        text = page.get_text("text").strip()

        if text:
            pages_data.append({
                "page_number": page_num + 1,  # 1-indexed
                "text": text
            })

    doc.close()
    return pages_data
