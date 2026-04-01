import './App.css';
import Coin from './components/Coin';
import Countdown from './components/Countdown';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <div className="app__background" />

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

      <a
        className="app__bot-link"
        href="https://t.me/TCK_GameBot/TCK_GameBot"
        target="_blank"
        rel="noopener noreferrer"
      >
        Грати в Telegram
      </a>

      <Footer />
    </div>
  );
}

export default App;
