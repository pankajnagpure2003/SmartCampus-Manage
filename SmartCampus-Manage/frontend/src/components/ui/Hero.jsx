//import "../../hero.css";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-left">
        <h4>Welcome to</h4>

        <h1>
          Smart Campus <span>Management System</span>
        </h1>

        <p>
          An integrated platform to simplify campus operations,
          enhance communication, and deliver a smarter experience.
        </p>

        <div className="hero-btns">
          <button className="primary">Explore Campus</button>
          <button className="secondary">Learn More</button>
        </div>
      </div>

      <div className="hero-right">
        <img src="/campus.jpg" />
      </div>
    </div>
  );
}