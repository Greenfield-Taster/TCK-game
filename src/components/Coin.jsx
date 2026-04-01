import './Coin.css';
import logo from '../assets/logo.jpg';

function Coin() {
  return (
    <div className="coin">
      <div className="coin__glow" />
      <img src={logo} alt="TCK Coin" className="coin__image" />
    </div>
  );
}

export default Coin;
