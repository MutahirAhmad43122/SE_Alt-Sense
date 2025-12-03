import os
import json
import google.generativeai as genai
from fastapi import HTTPException

# Configure API key
def configure_genai():
    """
    Configures the Google Generative AI library with the API key from environment variables.
    """
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        print("Warning: GEMINI_API_KEY not found in environment variables")
    genai.configure(api_key=api_key)

async def generate_caption_content(image_path: str, context_keyword: str = None) -> dict:
    """
    Generates alt text and a detailed caption for the given image using Gemini API.

    Args:
        image_path (str): The file path to the image.
        context_keyword (str, optional): A keyword to provide context for the caption.

    Returns:
        dict: A dictionary containing 'alt_text' and 'caption'.

    Raises:
        HTTPException: If the AI generation fails.
    """
    configure_genai()
    
    try:
        model = genai.GenerativeModel('gemini-flash-latest')
        
        # Upload the image file
        # Note: In a production environment with high traffic, we might want to pass the image data directly 
        # or manage file uploads differently. For this assignment, uploading the local file is fine.
        # However, the python client supports passing PIL images or bytes directly to generate_content 
        # which is faster for single requests than the file API if we already have the file locally.
        # Let's use the simpler approach of passing the file path to a helper or just reading bytes.
        # Actually, for Gemini 1.5 Flash, we can pass the image data directly if we read it.
        
        import PIL.Image
        img = PIL.Image.open(image_path)

        prompt = """
        Analyze this image and provide two specific outputs in JSON format:
        1. "alt_text": A concise, accessibility-focused description (max 125 characters).
        2. "caption": A detailed, engaging caption suitable for social media or SEO.
        """
        
        if context_keyword:
            prompt += f"\nIncorporate the context keyword '{context_keyword}' naturally into the detailed caption."

        prompt += "\nOutput must be valid JSON with keys 'alt_text' and 'caption'."

        response = model.generate_content([prompt, img])
        
        # Clean up response text to ensure it's valid JSON
        response_text = response.text.strip()
        if response_text.startswith("```json"):
            response_text = response_text[7:]
        if response_text.endswith("```"):
            response_text = response_text[:-3]
            
        return json.loads(response_text)

    except Exception as e:
        print(f"Error generating content: {e}")
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")
