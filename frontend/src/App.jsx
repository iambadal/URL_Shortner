import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import MyLinks from "./pages/MyLinks";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import Faqs from "./pages/Faqs";
function App() {
  return (
    <BrowserRouter basename="/shortener">
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/links"
          element={<MyLinks />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />
        <Route
          path="/profile"
          element={<Profile></Profile>}
        />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faqs" element={<Faqs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
