import json
from pathlib import Path

from backend.database import SessionLocal
from backend.models import Recipe, RecipeIngredient, RecipeStep, Tag


def load_recipes():
    file_path = Path(__file__).parent / "seed_data" / "recipes.json"

    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def create_recipe(recipe_data, db):
    ingredients = [
        RecipeIngredient(**ingredient)
        for ingredient in recipe_data["ingredients"]
    ]

    steps = [
        RecipeStep(**step)
        for step in recipe_data["steps"]
    ]

    tags = []

    for tag_name in recipe_data["tags"]:
        tag = db.query(Tag).filter_by(name=tag_name).first()

        if tag is None:
            tag = Tag(name=tag_name)

        tags.append(tag)

    recipe = Recipe(
        name=recipe_data["name"],
        description=recipe_data.get("description"),
        difficulty=recipe_data.get("difficulty"),
        prep_time=recipe_data.get("prep_time"),
        cook_time=recipe_data.get("cook_time"),
        servings=recipe_data.get("servings"),
        is_seeded=True,
        ingredients=ingredients,
        steps=steps,
        tags=tags
    )

    return recipe


def seed_database():
    recipes = load_recipes()
    db = SessionLocal()

    try:
        print(f"Loaded {len(recipes)} recipes.")

        existing_names = {
            name for (name,) in db.query(Recipe.name)
            .filter(Recipe.is_seeded.is_(True))
            .all()
        }

        for recipe_data in recipes:
            recipe_name = recipe_data["name"]

            if recipe_name in existing_names:
                print(f"Skipping {recipe_name} - already exists.")
                continue

            recipe = create_recipe(recipe_data, db)
            db.add(recipe)
            existing_names.add(recipe_name)

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()




if __name__ == "__main__":
    seed_database()

