import ScrollToTop from './ScrollToTop'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './LandingPage'
import AcademicPortfolio from './AcademicPortfolio'
import BeyondAcademia from "./BeyondAcademia";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/academic-portfolio"
          element={<AcademicPortfolio />}
        />
        <Route
          path="/beyond-academia"
          element={<BeyondAcademia />}
        />
        <Route
          path="/blog"
          element={<div className="p-10">Blog — Coming Soon</div>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
