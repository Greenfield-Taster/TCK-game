import './App.css';
import Coin from './components/Coin';
import Countdown from './components/Countdown';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <div className="app__background">
        <div className="app__road-line app__road-line--left" />
        <div className="app__road-line app__road-line--right" />
      </div>

      <header className="app__header">
        <h1 className="app__title">
          <span className="app__title-tck">TCK</span>
          <span className="app__title-sub">STREET HUSTLE</span>
        </h1>
      </header>

      <main className="app__main">
        <Coin />
        <Countdown />
      </main>

      <Footer />
    </div>
  );
}

export default App;
