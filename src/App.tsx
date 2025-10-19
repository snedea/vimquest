import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { Game } from '@/pages/Game';
import { LevelSelect } from '@/pages/LevelSelect';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:levelId" element={<Game />} />
        <Route path="/levels" element={<LevelSelect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
