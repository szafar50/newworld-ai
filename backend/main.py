from fastapi import FastAPI
import json
import os
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware 
class StoryRequest(BaseModel):
    content: str




app = FastAPI(title="NewWorld Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# File to store stories
STORY_FILE = "stories.log"

# Create file if it doesn't exist
if not os.path.exists(STORY_FILE):
    open(STORY_FILE, 'w').close()

# In-memory storage (for now)
stories = []

# Load existing stories
try:
    with open(STORY_FILE, "r") as f:
        stories = [line.strip() for line in f if line.strip()]
except Exception as e:
    print(f"Warning: Could not read log file: {e}")

@app.get("/")
def home():
    return {"message": "Backend is running 🚀", "total_stories": len(stories)}


@app.post("/save")
def save_story(request: StoryRequest):
    content = request.content.strip()
    if not content:
        return {"status": "error", "detail": "Empty story"}
    
    stories.append(content)
    with open(STORY_FILE, "a") as f:
        f.write(content + "\n")
    
    return {"status": "saved", "content": content, "total": len(stories)}

@app.get("/search")
def search_stories(query: str):
    if not query.strip():
        return {"error": "Query required"}
    
    # Read all stories from file
    matches = []
    try:
        with open(STORY_FILE, "r") as f:
            for line in f:
                line = line.strip()
                if query.lower() in line.lower():
                    matches.append(line)
    except Exception as e:
        return {"error": f"Search failed: {str(e)}"}
    
    return {"query": query, "matches": matches}