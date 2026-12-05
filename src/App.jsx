import Navbar from "./components/Navbar";
import PointerBackground from "./components/PointerBackground";
import Intro from "./sections/Intro";
import WhoIAm from "./sections/WhoIAm";
import WhatIBuild from "./sections/WhatIBuilt";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <PointerBackground />
      <Navbar />

      <main>
        <Intro />
        <WhoIAm />
        <WhatIBuild />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
