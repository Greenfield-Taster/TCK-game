import './Coin.css';

function Coin() {
  return (
    <div className="coin">
      <div className="coin__glow" />
      <div className="coin__body">
        <div className="coin__inner">
          <span className="coin__text">TCK</span>
          <div className="coin__icon">
            <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="10" width="56" height="22" rx="4" fill="#b8860b" />
              <rect x="0" y="14" width="12" height="14" rx="3" fill="#b8860b" />
              <rect x="52" y="14" width="12" height="14" rx="3" fill="#b8860b" />
              <circle cx="14" cy="32" r="6" fill="#333" stroke="#b8860b" strokeWidth="2" />
              <circle cx="50" cy="32" r="6" fill="#333" stroke="#b8860b" strokeWidth="2" />
              <rect x="16" y="8" width="32" height="10" rx="3" fill="#b8860b" opacity="0.7" />
              <rect x="8" y="12" width="48" height="2" fill="#8B6914" opacity="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Coin;
