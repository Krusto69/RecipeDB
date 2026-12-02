from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import SessionLocal
from backend.dependencies import get_db
from backend.models import Recipe, RecipeIngredient, RecipeStep, Tag
from backend.routers.images import delete_image
from backend.schemas import RecipeCreate, RecipeResponse, RecipeUpdate

router = APIRouter()


# CREATE
@router.post("/recipes", response_model=RecipeResponse, status_code=201)
def create_recipe(recipe: RecipeCreate, db: Session = Depends(get_db)):
    recipe_data = recipe.model_dump(exclude={"ingredients", "steps", "tags"})

    db_recipe = Recipe(**recipe_data)

    db_recipe.ingredients = [
        RecipeIngredient(**ingredient.model_dump()) for ingredient in recipe.ingredients
    ]

    db_recipe.steps = [RecipeStep(**step.model_dump()) for step in recipe.steps]

    for tag_name in recipe.tags:
        tag = db.query(Tag).filter(Tag.name == tag_name).first()

        if not tag:
            tag = Tag(name=tag_name)
            db.add(tag)

        db_recipe.tags.append(tag)

    try:
        db.add(db_recipe)
        db.commit()
        db.refresh(db_recipe)
    except Exception:
        db.rollback()
        raise

    return db_recipe


# READ ALL
@router.get("/recipes", response_model=list[RecipeResponse])
def get_recipes(
    is_seeded: bool | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Recipe)

    if is_seeded is not None:
        query = query.filter(Recipe.is_seeded == is_seeded)

    return query.all()


# READ ONE
@router.get("/recipes/{recipe_id}", response_model=RecipeResponse)
def get_recipe(recipe_id: int, db: Session = Depends(get_db)):
    recipe = db.get(Recipe, recipe_id)

    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")

    return recipe


# UPDATE
@router.put("/recipes/{recipe_id}", response_model=RecipeResponse)
def update_recipe(
    recipe_id: int,
    recipe_data: RecipeUpdate,
    db: Session = Depends(get_db),
):
    recipe = db.get(Recipe, recipe_id)

    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")

    if recipe.is_seeded:
        raise HTTPException(
            status_code=403,
            detail="Seeded recipes cannot be edited.",
        )

    update_data = recipe_data.model_dump(exclude={"ingredients", "steps", "tags"})

    for field, value in update_data.items():
        setattr(recipe, field, value)

    recipe.ingredients.clear()
    db.flush()

    recipe.ingredients = [
        RecipeIngredient(**ingredient.model_dump())
        for ingredient in recipe_data.ingredients
    ]

    recipe.steps.clear()
    db.flush()

    recipe.steps = [RecipeStep(**step.model_dump()) for step in recipe_data.steps]

    recipe.tags = []

    for tag_name in recipe_data.tags:
        tag = db.query(Tag).filter(Tag.name == tag_name).first()

        if not tag:
            tag = Tag(name=tag_name)
            db.add(tag)

        recipe.tags.append(tag)

    try:
        db.commit()
        db.refresh(recipe)
    except Exception:
        db.rollback()
        raise

    return recipe


# DELETE
@router.delete("/recipes/{recipe_id}", status_code=204)
def delete_recipe(recipe_id: int, db: Session = Depends(get_db)):
    recipe = db.get(Recipe, recipe_id)

    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")

    if recipe.image_path:
        delete_image(recipe.image_path)

    db.delete(recipe)
    db.commit()
