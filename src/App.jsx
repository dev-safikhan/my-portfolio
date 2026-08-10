import Header from "./pages/Header/Header";
import Home from "./pages/Home";
import MainFooter from "./pages/MainFooter";
import MainPreload from "./pages/MainPreload";

function App() {
  return (
    <div>
      <MainPreload />
      {/* Ab App.jsx direct MainHero ko render karega */}
      <Header />
      <Home />
      <MainFooter />
    </div>
  );
}

export default App;
