import "./App.css";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import CreateRecipe from "./pages/CreateRecipe";
import MyRecipes from "./pages/MyRecipes";
import ViewRecipe from "./pages/ViewRecipe";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/create-recipe" element={<CreateRecipe />} />
            <Route path="/my-recipes" element={<MyRecipes />} />
            <Route path="/recipes/:recipeId" element={<ViewRecipe />} />
            <Route path="/recipes/:recipeId/edit" element={<CreateRecipe />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
