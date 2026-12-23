
import About from "./Components/About/About";
import Contactme from "./Components/Contactme/Contactme";
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Projects from "./Components/Projects/Projects";

function App() {
  return (
    <div className="bg-[#171d32] h-auto w-full overflow-hidden">
      <Navbar />
      <Home />
      <About />
      <Projects/>
      <Contactme />
    </div>
  );
}

export default App;
