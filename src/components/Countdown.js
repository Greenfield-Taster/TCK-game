import { useState, useEffect } from 'react';
import './Countdown.css';

const TARGET_DATE = new Date('2026-06-19T14:20:00Z');

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(num) {
  return String(num).padStart(2, '0');
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const { days, hours, minutes, seconds } = timeLeft;
  const isOver = days === 0 && hours === 0 && minutes === 0 && seconds === 0;

  if (isOver) {
    return (
      <div className="countdown">
        <h2 className="countdown__label">Лістинг відбувся!</h2>
      </div>
    );
  }

  return (
    <div className="countdown">
      <h2 className="countdown__label">До лістингу TCK</h2>
      <div className="countdown__timer">
        <div className="countdown__block">
          <span className="countdown__value">{days}</span>
          <span className="countdown__unit">днів</span>
        </div>
        <span className="countdown__separator">:</span>
        <div className="countdown__block">
          <span className="countdown__value">{pad(hours)}</span>
          <span className="countdown__unit">годин</span>
        </div>
        <span className="countdown__separator">:</span>
        <div className="countdown__block">
          <span className="countdown__value">{pad(minutes)}</span>
          <span className="countdown__unit">хвилин</span>
        </div>
        <span className="countdown__separator">:</span>
        <div className="countdown__block">
          <span className="countdown__value">{pad(seconds)}</span>
          <span className="countdown__unit">секунд</span>
        </div>
      </div>
    </div>
  );
}

export default Countdown;
