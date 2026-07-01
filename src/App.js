import './App.css';
import Navbar from './components/section/Navbar';
import Presentation from './components/section/Presentation';
import Skills from './components/section/Skills';
import Footer from './components/section/Footer';
import Projects from './components/section/Projects';
import Background from './components/background/Background';


function App() {
  return (
    <div className="App">
      <Background/>
      <Navbar/>
      <Presentation/>
      <Skills/>
      <Projects/>
      <Footer/>
    </div>
  );
}

export default App;
