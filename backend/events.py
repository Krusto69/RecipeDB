from sqlalchemy import event, select
from sqlalchemy.orm import Session

from backend.models import Recipe, RecipeTag, Tag


@event.listens_for(Session, "before_flush")
def delete_orphaned_tags(session, flush_context, instances):
    # Find recipes scheduled for deletion.
    deleted_recipes = [
        recipe for recipe in session.deleted if isinstance(recipe, Recipe)
    ]

    if not deleted_recipes:
        return

    deleted_recipe_ids = {recipe.id for recipe in deleted_recipes}

    # Find tags associated with the recipes being deleted.
    affected_tag_ids = set(
        session.scalars(
            select(RecipeTag.tag_id).where(RecipeTag.recipe_id.in_(deleted_recipe_ids))
        ).all()
    )

    if not affected_tag_ids:
        return

    # Find which of those tags are still used by other recipes.
    used_tag_ids = set(
        session.scalars(
            select(RecipeTag.tag_id).where(
                RecipeTag.tag_id.in_(affected_tag_ids),
                RecipeTag.recipe_id.notin_(deleted_recipe_ids),
            )
        ).all()
    )

    # Anything not used by another recipe is an orphan.
    orphaned_tag_ids = affected_tag_ids - used_tag_ids

    if not orphaned_tag_ids:
        return

    orphaned_tags = session.scalars(
        select(Tag).where(Tag.id.in_(orphaned_tag_ids))
    ).all()

    for tag in orphaned_tags:
        session.delete(tag)
