from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class IngredientCreate(BaseModel):
    ingredient_name: str
    quantity: Decimal | None = None
    unit: str | None = None


class StepCreate(BaseModel):
    step_number: int
    instruction: str


class RecipeCreate(BaseModel):
    name: str
    difficulty: str | None = None
    description: str | None = None
    prep_time: int | None = None
    cook_time: int | None = None
    servings: int | None = None
    calories: Decimal | None = None
    protein: Decimal | None = None
    carbs: Decimal | None = None
    fat: Decimal | None = None
    fibre: Decimal | None = None
    saturates: Decimal | None = None
    salt: Decimal | None = None
    image_path: str | None = None
    ingredients: list[IngredientCreate] = Field(default_factory=list)
    steps: list[StepCreate] = Field(default_factory=list)
    tags: list[str] = Field(default_factory=list)


class RecipeUpdate(BaseModel):
    name: str | None = None
    difficulty: str | None = None
    description: str | None = None
    prep_time: int | None = None
    cook_time: int | None = None
    servings: int | None = None
    calories: Decimal | None = None
    protein: Decimal | None = None
    carbs: Decimal | None = None
    fat: Decimal | None = None
    fibre: Decimal | None = None
    saturates: Decimal | None = None
    salt: Decimal | None = None
    image_path: str | None = None
    ingredients: list[IngredientCreate] | None = None
    steps: list[StepCreate] | None = None
    tags: list[str] | None = None


class TagResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str


class IngredientResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    ingredient_name: str
    quantity: Decimal | None
    unit: str | None


class StepResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    step_number: int
    instruction: str


class RecipeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    difficulty: str | None
    description: str | None
    prep_time: int | None
    cook_time: int | None
    servings: int | None
    calories: Decimal | None
    protein: Decimal | None
    carbs: Decimal | None
    fat: Decimal | None
    fibre: Decimal | None
    saturates: Decimal | None
    salt: Decimal | None
    image_path: str | None
    is_seeded: bool
    tags: list[TagResponse]
    ingredients: list[IngredientResponse]
    steps: list[StepResponse]


class IngredientUpdate(BaseModel):
    ingredient_name: str | None = None
    quantity: Decimal | None = None
    unit: str | None = None


class StepUpdate(BaseModel):
    step_number: int | None = None
    instruction: str | None = None


class TagCreate(BaseModel):
    name: str


class TagUpdate(BaseModel):
    name: str | None = None


class RatingCreate(BaseModel):
    rating: int = Field(ge=1, le=5)
    comment: str | None = None


class RatingUpdate(BaseModel):
    rating: int | None = Field(default=None, ge=1, le=5)
    comment: str | None = None


class RatingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    rating: int
    comment: str | None
