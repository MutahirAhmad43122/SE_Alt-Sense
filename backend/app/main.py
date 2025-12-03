from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Alt-Sense API", version="1.0.0")

# Configure CORS
# In production, you should set ALLOWED_ORIGINS to your frontend domain
import os
allowed_origins_str = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
allowed_origins = allowed_origins_str.split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For simplicity in this demo, we allow all. You can restrict this later.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to Alt-Sense API"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}

from app.routers import captioning
app.include_router(captioning.router)
