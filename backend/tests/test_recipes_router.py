# testing CRUD for the recipes router


def test_create_recipe(client):
    response = client.post("/recipes", json={"name": "Pancakes"})

    assert response.status_code == 201

    data = response.json()

    assert data["name"] == "Pancakes"
    assert data["id"] is not None


def test_get_recipes(client):
    client.post("/recipes", json={"name": "Pancakes"})
    client.post("/recipes", json={"name": "Pizza"})

    response = client.get("/recipes")

    assert response.status_code == 200

    data = response.json()

    assert len(data) == 2
    assert data[0]["name"] == "Pancakes"
    assert data[1]["name"] == "Pizza"


def test_get_recipe(client):
    create_response = client.post("/recipes", json={"name": "Pancakes"})

    recipe_id = create_response.json()["id"]

    response = client.get(f"/recipes/{recipe_id}")

    assert response.status_code == 200
    assert response.json()["id"] == recipe_id
    assert response.json()["name"] == "Pancakes"


def test_get_recipe_not_found(client):
    response = client.get("/recipes/-1")

    assert response.status_code == 404
    assert response.json()["detail"] == "Recipe not found"


def test_update_recipe(client):
    create_response = client.post(
        "/recipes",
        json={
            "name": "American Pancakes",
            "description": "Fluffy American-style pancakes",
            "prep_time": 10,
        },
    )
    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={
            "name": "American Pancakes",
            "description": "Fluffy American-style pancakes",
            "difficulty": "Easy",
            "prep_time": 10,
            "cook_time": 15,
            "servings": 2,
            "calories": 350,
            "protein": 10,
            "carbs": 50,
            "fat": 12,
            "fibre": 2,
            "saturates": 4,
            "salt": 0.5,
            "image_path": None,
            "ingredients": [],
            "steps": [],
            "tags": [],
        },
    )

    assert response.json()["id"] == recipe_id
    assert response.json()["description"] == "Fluffy American-style pancakes"
    assert response.json()["prep_time"] == 10
    assert response.json()["difficulty"] == "Easy"
    assert response.json()["cook_time"] == 15
    assert response.json()["servings"] == 2
    assert response.json()["calories"] == "350"
    assert response.json()["protein"] == "10"
    assert response.json()["carbs"] == "50"
    assert response.json()["fat"] == "12"
    assert response.json()["fibre"] == "2"
    assert response.json()["saturates"] == "4"
    assert response.json()["salt"] == "0.5"
    assert response.json()["image_path"] is None
    assert response.json()["ingredients"] == []
    assert response.json()["steps"] == []
    assert response.json()["tags"] == []


def test_update_recipe_not_found(client):
    response = client.put("/recipes/-1", json={"name": "American Pancakes"})

    assert response.status_code == 404


def test_delete_recipe(client):
    create_response = client.post("/recipes", json={"name": "Pancakes"})

    recipe_id = create_response.json()["id"]

    response = client.delete(f"/recipes/{recipe_id}")

    assert response.status_code == 204

    get_response = client.get(f"/recipes/{recipe_id}")

    assert get_response.status_code == 404


def test_create_recipe_defaults_is_seeded_to_false(client):
    response = client.post("/recipes/", json={"name": "Chicken Teriyaki"})

    assert response.status_code == 201
    assert response.json()["is_seeded"] is False


def test_update_recipe_ingredients(client):
    create_response = client.post("/recipes", json={"name": "Pancakes"})

    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={
            "name": "Pancakes",
            "ingredients": [
                {"ingredient_name": "Flour", "quantity": 200, "unit": "g"},
                {"ingredient_name": "Milk", "quantity": 300, "unit": "ml"},
            ],
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert len(data["ingredients"]) == 2

    assert data["ingredients"][0]["ingredient_name"] == "Flour"
    assert data["ingredients"][0]["quantity"] == "200"
    assert data["ingredients"][0]["unit"] == "g"

    assert data["ingredients"][1]["ingredient_name"] == "Milk"
    assert data["ingredients"][1]["quantity"] == "300"
    assert data["ingredients"][1]["unit"] == "ml"


def test_update_recipe_steps(client):
    create_response = client.post("/recipes", json={"name": "Pancakes"})

    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={
            "name": "Pancakes",
            "steps": [
                {"step_number": 1, "instruction": "Mix the flour and milk together."},
                {"step_number": 2, "instruction": "Cook the pancakes in a frying pan."},
            ],
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert len(data["steps"]) == 2

    assert data["steps"][0]["step_number"] == 1
    assert data["steps"][0]["instruction"] == "Mix the flour and milk together."

    assert data["steps"][1]["step_number"] == 2
    assert data["steps"][1]["instruction"] == "Cook the pancakes in a frying pan."


def test_update_recipe_tags(client):
    create_response = client.post("/recipes", json={"name": "Pancakes"})

    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={"name": "Pancakes", "tags": ["Breakfast", "Vegetarian"]},
    )

    assert response.status_code == 200

    data = response.json()

    assert len(data["tags"]) == 2
    assert data["tags"][0]["name"] == "Breakfast"
    assert data["tags"][1]["name"] == "Vegetarian"


def test_update_recipe_replaces_relationships(client):
    create_response = client.post(
        "/recipes",
        json={
            "name": "Pancakes",
            "ingredients": [{"ingredient_name": "Flour", "quantity": 200, "unit": "g"}],
            "steps": [{"step_number": 1, "instruction": "Mix the flour."}],
            "tags": ["Breakfast"],
        },
    )

    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={
            "name": "Pancakes",
            "ingredients": [{"ingredient_name": "Milk", "quantity": 300, "unit": "ml"}],
            "steps": [{"step_number": 1, "instruction": "Heat the milk."}],
            "tags": ["Vegetarian"],
        },
    )

    assert response.status_code == 200

    data = response.json()

    # Ingredients
    assert len(data["ingredients"]) == 1
    assert data["ingredients"][0]["ingredient_name"] == "Milk"

    # Steps
    assert len(data["steps"]) == 1
    assert data["steps"][0]["instruction"] == "Heat the milk."

    # Tags
    assert len(data["tags"]) == 1
    assert data["tags"][0]["name"] == "Vegetarian"


def test_update_recipe_clears_relationships(client):
    create_response = client.post(
        "/recipes",
        json={
            "name": "Pancakes",
            "ingredients": [{"ingredient_name": "Flour", "quantity": 200, "unit": "g"}],
            "steps": [{"step_number": 1, "instruction": "Mix the flour."}],
            "tags": ["Breakfast"],
        },
    )

    recipe_id = create_response.json()["id"]

    response = client.put(
        f"/recipes/{recipe_id}",
        json={"name": "Pancakes", "ingredients": [], "steps": [], "tags": []},
    )

    assert response.status_code == 200

    data = response.json()

    assert data["ingredients"] == []
    assert data["steps"] == []
    assert data["tags"] == []
