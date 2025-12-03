import shutil
import os
import uuid
from fastapi import APIRouter, UploadFile, File, Form, HTTPException

router = APIRouter(
    prefix="/api",
    tags=["captioning"],
    responses={404: {"description": "Not found"}},
)

UPLOAD_DIR = "backend/temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/generate-caption")
async def generate_caption(
    file: UploadFile = File(...),
    context_keyword: str = Form(None)
):
    """
    Endpoint to generate captions and alt text for an uploaded image.

    Args:
        file (UploadFile): The uploaded image file (must be image/png or image/jpeg).
        context_keyword (str, optional): Additional context for the caption generation.

    Returns:
        dict: JSON response with 'image_id', 'alt_text', and 'caption'.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    file_extension = file.filename.split(".")[-1]
    file_name = f"{uuid.uuid4()}.{file_extension}"
    file_path = os.path.join(UPLOAD_DIR, file_name)

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Call Gemini Service
        from app.services.gemini_service import generate_caption_content
        ai_result = await generate_caption_content(file_path, context_keyword)
        
        return {
            "image_id": file_name,
            "alt_text": ai_result.get("alt_text", "Error generating alt text"),
            "caption": ai_result.get("caption", "Error generating caption")
        }
        
    except HTTPException as he:
        raise he
    except Exception as e:
        # Clean up file on error
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")
    finally:
        # Optional: Clean up file after successful processing if we don't want to keep it
        # For this assignment, we might want to keep it to serve it back if needed, 
        # but the requirements said "ensure cleanup afterwards".
        if os.path.exists(file_path):
            os.remove(file_path)
