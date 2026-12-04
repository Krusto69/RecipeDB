from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

import backend.events
from backend.routers import images, ingredients, ratings, recipes, steps, tags

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "RecipeDB API is running"}


app.include_router(recipes.router)
app.include_router(ingredients.router)
app.include_router(steps.router)
app.include_router(tags.router)
app.include_router(ratings.router)
app.include_router(images.router)

BASE_DIR = Path(__file__).resolve().parent

app.mount(
    "/images",
    StaticFiles(directory=BASE_DIR / "images"),
    name="images",
)
