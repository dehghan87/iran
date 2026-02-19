import MainLayout from "./layouts/main-layout/main-layout";

import HomePage from "./pages/home/home-page";
import { Routes, Route } from "react-router-dom";
import CharactersPage from "./pages/characters/characters-page";
import CharacterDetailPage from "./pages/character-detail/character-detail-page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
      </Route>
    </Routes>
  );
}

export default App;
