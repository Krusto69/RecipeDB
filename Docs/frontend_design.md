# RecipeDB – Frontend Design

## 1. Overview

RecipeDB is a recipe management and discovery application with a social-media-inspired design.

The long-term vision (V2) is a platform where users can share recipes, discover other users' creations and interact with a community.

V1 will initially be a single-user application. However, its design should resemble the intended V2 experience as closely as possible, allowing social features to be introduced later without requiring a complete redesign.

### Design principles

- **Social-media-inspired:** Take inspiration from platforms such as Instagram, particularly their feed-based layouts and navigation.
- **Recipe discovery:** Make browsing and discovering recipes a central part of the experience.
- **Simple and intuitive:** Pages should be easy to navigate and understand.
- **Consistent:** Maintain a consistent layout and visual style throughout the application.
- **Future-proof:** Consider the eventual multi-user experience when making design decisions.

---

## 2. Page Structure

The proposed application will contain the following pages:

| Page | Purpose |
|---|---|
| Home | Main landing page and recipe discovery feed |
| Explore | Search, browse and filter recipes |
| Saved Recipes | View recipes saved for later |
| My Recipes | Manage personally created recipes |
| Profile | View personal profile and recipes |
| Create Recipe | Create a new recipe |
| Recipe Details | View an individual recipe |
| Edit Recipe | Modify an existing recipe |

---

## 3. Home Page

### Purpose

The homepage is the main landing page of RecipeDB. It should encourage recipe discovery and provide an overview of interesting recipes.

In V2, this page will become a social feed displaying recipes shared by other users.

In V1, the feed will instead display frequently searched or otherwise relevant recipes.

### Layout

The homepage will use a two-column layout:

- **Left sidebar:** Contains the main application navigation.
- **Main content:** Contains the search bar and recipe feed, occupying the remaining available space.

There will initially be no top navigation bar.

The main content will use the available width to the right of the sidebar. A separate right-hand panel may be introduced in the future.

### Sidebar navigation

The sidebar will provide access to:

- Home
- Explore
- Saved Recipes
- My Recipes
- Profile
- Create Recipe

### Main content

The main content area will contain:

- A recipe search bar above the feed.
- A vertically arranged feed of recipe posts.
- Recipe photographs and relevant information.
- Links to individual recipe pages.

### Recipe posts

Each post should display:

- Recipe photograph.
- Recipe name.
- Short description.
- Rating.
- Preparation and cooking time.
- Associated tags.
- Link to view the full recipe.

Future V2 functionality may include likes, comments, author information and sharing options.

---

## 4. Explore Page

**Purpose:** Allow users to discover recipes through searching and filtering.

*To be defined.*

## 5. Saved Recipes Page

**Purpose:** Provide access to recipes the user has saved for later.

*To be defined.*

## 6. My Recipes Page

**Purpose:** Display and manage recipes personally created by the user.

*To be defined.*

## 7. Profile Page

**Purpose:** Display the user's profile and associated recipes.

The V1 profile will represent the current user. In V2, profiles will become part of the wider social experience.

*To be defined.*

## 8. Create Recipe Page

**Purpose:** Allow users to create and save new recipes.

*To be defined.*

## 9. Recipe Details Page

**Purpose:** Display the complete information associated with an individual recipe.

*To be defined.*

## 10. Edit Recipe Page

**Purpose:** Allow users to modify an existing recipe.

*To be defined.*

---

## 11. Future Design Considerations

The following features are outside the scope of V1 but should be considered when designing the application:

- Multiple user accounts.
- Public user profiles.
- Community recipe feed.
- Following other users.
- Likes and comments.
- Sharing recipes.
- Global recipe discovery.
- Community ratings and reviews.

## 12. Settings Page

TBD

