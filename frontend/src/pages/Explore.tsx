import { useState, useEffect } from "react";
import { getRecipes } from "../services/recipes";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../components/RecipeCard";
import { getTags } from "../services/tags";
import type { Tag } from "../types/Tag";
import "./Explore.css";

function Explore() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [tagSearch, setTagSearch] = useState("");

  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(
    [],
  );
  const [selectedPrepTimes, setSelectedPrepTimes] = useState<string[]>([]);
  const [selectedCookTimes, setSelectedCookTimes] = useState<string[]>([]);
  const [selectedServings, setSelectedServings] = useState<string[]>([]);

  useEffect(() => {
    getRecipes().then((data) => {
      setRecipes(data);
    });

    getTags().then((data) => {
      setTags(data);
    });
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const query = searchQuery.toLowerCase();

    const matchesName = recipe.name.toLowerCase().includes(query);

    const matchesDescription = recipe.description
      ?.toLowerCase()
      .includes(query);

    const matchesIngredients = recipe.ingredients.some((ingredient) =>
      ingredient.ingredient_name.toLowerCase().includes(query),
    );

    const matchesSearch =
      matchesName || matchesDescription || matchesIngredients;
    // Difficulty
    const matchesDifficulty =
      selectedDifficulties.length === 0 ||
      selectedDifficulties.includes(recipe.difficulty ?? "");

    // Preparation time
    const matchesPrepTime =
      selectedPrepTimes.length === 0 ||
      selectedPrepTimes.some((time) => {
        const prep = recipe.prep_time;

        if (prep === null) return false;

        switch (time) {
          case "Under 15 min":
            return prep < 15;
          case "15-30 min":
            return prep >= 15 && prep < 30;
          case "30-60 min":
            return prep >= 30 && prep < 60;
          case "60+ min":
            return prep >= 60;
          default:
            return false;
        }
      });

    // Total cooking time (preparation + cooking)
    const matchesCookTime =
      selectedCookTimes.length === 0 ||
      selectedCookTimes.some((time) => {
        if (recipe.prep_time === null || recipe.cook_time === null) {
          return false;
        }

        const total = recipe.prep_time + recipe.cook_time;

        switch (time) {
          case "Under 30 min":
            return total < 30;
          case "30-60 min":
            return total >= 30 && total < 60;
          case "60-90 min":
            return total >= 60 && total < 90;
          case "90+ min":
            return total >= 90;
          default:
            return false;
        }
      });

    // Servings
    const matchesServings =
      selectedServings.length === 0 ||
      selectedServings.some((range) => {
        const servings = recipe.servings;

        if (servings === null) return false;

        switch (range) {
          case "1-2":
            return servings >= 1 && servings <= 2;
          case "3-4":
            return servings >= 3 && servings <= 4;
          case "5-6":
            return servings >= 5 && servings <= 6;
          case "7+":
            return servings >= 7;
          default:
            return false;
        }
      });

    // Tags
    const matchesTags =
      selectedTags.length === 0 ||
      recipe.tags.some((tag) => selectedTags.includes(tag.id));

    return (
      matchesSearch &&
      matchesDifficulty &&
      matchesPrepTime &&
      matchesCookTime &&
      matchesServings &&
      matchesTags
    );
  });

  return (
    <>
      <header className="feed-header">
        <button
          className="filter-button"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          Filters
        </button>

        <input
          type="text"
          placeholder="Search recipes..."
          className="search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </header>

      {filtersOpen && (
        <>
          <div className="filter-panel">
            {/* Difficulty */}
            <div className="filter-group">
              <h3>Difficulty</h3>
              {["Easy", "Medium", "Hard"].map((difficulty) => (
                <label key={difficulty}>
                  <input
                    type="checkbox"
                    checked={selectedDifficulties.includes(difficulty)}
                    onChange={() => {
                      setSelectedDifficulties(
                        selectedDifficulties.includes(difficulty)
                          ? selectedDifficulties.filter(
                              (value) => value !== difficulty,
                            )
                          : [...selectedDifficulties, difficulty],
                      );
                    }}
                  />
                  {difficulty}
                </label>
              ))}
            </div>

            {/* Preparation time */}
            <div className="filter-group">
              <h3>Preparation time</h3>
              {["Under 15 min", "15-30 min", "30-60 min", "60+ min"].map(
                (time) => (
                  <label key={time}>
                    <input
                      type="checkbox"
                      checked={selectedPrepTimes.includes(time)}
                      onChange={() => {
                        setSelectedPrepTimes(
                          selectedPrepTimes.includes(time)
                            ? selectedPrepTimes.filter(
                                (value) => value !== time,
                              )
                            : [...selectedPrepTimes, time],
                        );
                      }}
                    />
                    {time}
                  </label>
                ),
              )}
            </div>

            {/* Total cooking time */}
            <div className="filter-group">
              <h3>Total cooking time</h3>
              {["Under 30 min", "30-60 min", "60-90 min", "90+ min"].map(
                (time) => (
                  <label key={time}>
                    <input
                      type="checkbox"
                      checked={selectedCookTimes.includes(time)}
                      onChange={() => {
                        setSelectedCookTimes(
                          selectedCookTimes.includes(time)
                            ? selectedCookTimes.filter(
                                (value) => value !== time,
                              )
                            : [...selectedCookTimes, time],
                        );
                      }}
                    />
                    {time}
                  </label>
                ),
              )}
            </div>

            {/* Servings */}
            <div className="filter-group">
              <h3>Servings</h3>
              {["1-2", "3-4", "5-6", "7+"].map((servings) => (
                <label key={servings}>
                  <input
                    type="checkbox"
                    checked={selectedServings.includes(servings)}
                    onChange={() => {
                      setSelectedServings(
                        selectedServings.includes(servings)
                          ? selectedServings.filter(
                              (value) => value !== servings,
                            )
                          : [...selectedServings, servings],
                      );
                    }}
                  />
                  {servings}
                </label>
              ))}
            </div>

            {/* Tags */}
            <div className="filter-group">
              <h3>Tags</h3>

              <input
                type="text"
                placeholder="Search tags..."
                value={tagSearch}
                onChange={(e) => setTagSearch(e.target.value)}
              />

              <div className="filter-tag-list">
                {tags
                  .filter((tag) =>
                    tag.name.toLowerCase().includes(tagSearch.toLowerCase()),
                  )
                  .map((tag) => (
                    <label key={tag.id}>
                      <input
                        type="checkbox"
                        checked={selectedTags.includes(tag.id)}
                        onChange={() => {
                          setSelectedTags(
                            selectedTags.includes(tag.id)
                              ? selectedTags.filter((id) => id !== tag.id)
                              : [...selectedTags, tag.id],
                          );
                        }}
                      />
                      {tag.name}
                    </label>
                  ))}
              </div>
            </div>
          </div>

          {/* Selected filters */}
          <div className="selected-filters">
            <h3>Selected Filters</h3>

            <div className="selected-filter-list">
              {tags
                .filter((tag) => selectedTags.includes(tag.id))
                .map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => {
                      setSelectedTags(
                        selectedTags.filter((id) => id !== tag.id),
                      );
                    }}
                  >
                    {tag.name} x
                  </button>
                ))}

              {selectedDifficulties.map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => {
                    setSelectedDifficulties(
                      selectedDifficulties.filter(
                        (value) => value !== difficulty,
                      ),
                    );
                  }}
                >
                  {difficulty} x
                </button>
              ))}

              {selectedPrepTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => {
                    setSelectedPrepTimes(
                      selectedPrepTimes.filter((value) => value !== time),
                    );
                  }}
                >
                  Prep: {time} x
                </button>
              ))}

              {selectedCookTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => {
                    setSelectedCookTimes(
                      selectedCookTimes.filter((value) => value !== time),
                    );
                  }}
                >
                  Cook: {time} x
                </button>
              ))}

              {selectedServings.map((servings) => (
                <button
                  key={servings}
                  onClick={() => {
                    setSelectedServings(
                      selectedServings.filter((value) => value !== servings),
                    );
                  }}
                >
                  Servings: {servings} x
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}

export default Explore;
