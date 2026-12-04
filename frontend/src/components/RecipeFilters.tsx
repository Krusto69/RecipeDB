import { useState, useEffect } from "react";
import { getTags } from "../services/tags";
import type { Tag } from "../types/Tag";
import "./RecipeFilters.css";

export interface RecipeFiltersData {
  selectedTags: number[];
  selectedDifficulties: string[];
  selectedPrepTimes: string[];
  selectedCookTimes: string[];
  selectedServings: string[];
}

interface RecipeFiltersProps {
  onChange: (filters: RecipeFiltersData) => void;
}

function RecipeFilters({ onChange }: RecipeFiltersProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [tagSearch, setTagSearch] = useState("");

  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(
    [],
  );
  const [selectedPrepTimes, setSelectedPrepTimes] = useState<string[]>([]);
  const [selectedCookTimes, setSelectedCookTimes] = useState<string[]>([]);
  const [selectedServings, setSelectedServings] = useState<string[]>([]);

  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    getTags().then((data) => {
      setTags(data);
    });
  }, []);

  useEffect(() => {
    onChange({
      selectedTags,
      selectedDifficulties,
      selectedPrepTimes,
      selectedCookTimes,
      selectedServings,
    });
  }, [
    selectedTags,
    selectedDifficulties,
    selectedPrepTimes,
    selectedCookTimes,
    selectedServings,
    onChange,
  ]);

  return (
    <div className="recipe-filters">
      <button
        className="filter-button"
        onClick={() => setFiltersOpen(!filtersOpen)}
      >
        Filters
      </button>

      {filtersOpen && (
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
                          ? selectedPrepTimes.filter((value) => value !== time)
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
                          ? selectedCookTimes.filter((value) => value !== time)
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
                        ? selectedServings.filter((value) => value !== servings)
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
          {/* Selected filters */}
          <div className="filter-group selected-filters">
            <h3>Selected Filters</h3>

            <div className="selected-filter-list">
              {/* Selected tags */}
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

              {/* Selected difficulties */}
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

              {/* Selected preparation times */}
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

              {/* Selected cooking times */}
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

              {/* Selected servings */}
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
        </div>
      )}
    </div>
  );
}

export default RecipeFilters;
