import "./App.css";
import sisyphusImg from "./assets/sisyphus.png";

export default function App() {
  return (
    <main className="page">
      <section className="hero-screen">
        <div className="container">
          <header className="heading">
            <h1 className="title">21st Century Sisyphus</h1>
            <p className="subtitle">A statistical endurance experiment.</p>
          </header>

          <section className="top-stats">
            <article className="stat-card">
              <span className="label">Clicks today</span>
              <span className="value">100 000</span>
            </article>

            <article className="stat-card">
              <span className="label">Expected events today</span>
              <span className="value">840</span>
            </article>

            <article className="stat-card">
              <span className="label">Actual events today</span>
              <span className="value">0</span>
            </article>

            <article className="stat-card">
              <span className="label">Chance of no event so far</span>
              <span className="value">≈ 0</span>
            </article>
          </section>

          <div className="sisyphus-zone">
            <div className="sisyphus-wrap">
              <img
                src={sisyphusImg}
                alt="Sisyphus pressing a key forever"
                className="sisyphus-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="epilogue-screen">
        <p className="epilogue-text">
          Even if you return after 100 years, he will still be here, clicking
        </p>
      </section>
    </main>
  );
}