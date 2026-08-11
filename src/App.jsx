import Header from "./pages/Header/Header";
import Home from "./pages/Home";
import MainFooter from "./pages/MainFooter";
import Mainpreload from "./pages/Mainpreload";

function App() {
  return (
    <div>
      <Mainpreload />
      {/* Ab App.jsx direct MainHero ko render karega */}
      <Header />
      <Home />
      <MainFooter />
    </div>
  );
}

export default App;
