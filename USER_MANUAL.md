# Alt-Sense: AI Accessibility Helper - User Manual

## Introduction
Alt-Sense is a powerful tool designed to help creators and developers make their content more accessible. By leveraging advanced AI, it automatically generates descriptive alt text and engaging captions for your images.

## Features
- **AI-Powered Analysis**: Uses Google's Gemini AI to understand image content.
- **Dual Output**: Generates both concise Alt Text (for accessibility) and detailed Captions (for social media/SEO).
- **Context Awareness**: Allows you to provide a specific context (e.g., "Instagram", "Product Page") to tailor the caption.
- **One-Click Copy**: Easily copy the generated text to your clipboard.

## Setup & Installation

### Prerequisites
- Python 3.10 or higher installed.
- Node.js and npm installed.
- A Google Gemini API Key.

### Steps
1.  **Clone the Repository**:
    ```bash
    git clone <repository-url>
    cd alt-sense
    ```

2.  **Configure Backend**:
    - Navigate to the `backend` directory: `cd backend`
    - Create a virtual environment: `python3 -m venv venv`
    - Activate the virtual environment:
        - Mac/Linux: `source venv/bin/activate`
        - Windows: `venv\Scripts\activate`
    - Install dependencies: `pip install -r requirements.txt`
    - Create a `.env` file in the `backend` directory and add your API key: `GEMINI_API_KEY=your_api_key_here`

3.  **Run Backend**:
    - From the `backend` directory (with venv activated):
    ```bash
    uvicorn app.main:app --reload --port 8000
    ```

4.  **Configure & Run Frontend**:
    - Open a new terminal and navigate to the `frontend` directory: `cd frontend`
    - Install dependencies: `npm install`
    - Run the development server:
    ```bash
    npm run dev
    ```

5.  **Access the App**:
    - Open your browser and go to `http://localhost:3000`.

## How to Use

1.  **Upload an Image**:
    - Drag and drop an image (PNG or JPG) onto the upload area, or click to select a file.

2.  **Add Context (Optional)**:
    - In the "Context Keyword" box, type where you plan to use the image (e.g., "LinkedIn", "Blog Post") or a specific topic you want the caption to focus on.

3.  **Generate**:
    - Click the **"Generate Captions"** button.
    - Wait a few seconds for the AI to process the image.

4.  **Use Results**:
    - **Alt Text**: Click "Copy" next to the Alt Text to use it for screen readers.
    - **Caption**: Click "Copy" next to the Caption to use it for your post.

## Troubleshooting
- **"AI generation failed"**: Check your `.env` file in the `backend` folder and ensure the `GEMINI_API_KEY` is correct.
- **Upload fails**: Ensure your image is a PNG or JPG file.
