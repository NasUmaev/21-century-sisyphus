import "./App.css";

export default function App() {
  return (
    <main className="page">
      <div className="rain" />
      <div className="rain rain-back" />

      <section className="hero">
        <div className="scene">
          <div className="room-glow" />

          <div className="desk">
            <div className="button-key">CLICK</div>
          </div>

          <div className="person">
            <div className="head" />
            <div className="body" />
            <div className="arm arm-back" />
            <div className="arm arm-front" />
            <div className="chair" />
          </div>
        </div>

        <div className="content">
          <p className="eyebrow">The cycle continues.</p>
          <h1>21 Century Sisyphus</h1>
          <p className="description">
            A website that clicks forever. Its only purpose is to resist
            probability.
          </p>

          <div className="stats">
            <div className="card">
              <span className="label">Clicks today</span>
              <span className="value">83,421</span>
            </div>

            <div className="card">
              <span className="label">Days elapsed</span>
              <span className="value">12,847</span>
            </div>

            <div className="card">
              <span className="label">0.84% hits today</span>
              <span className="value">702</span>
            </div>

            <div className="card">
              <span className="label">Status</span>
              <span className="value doomed">Still statistically doomed.</span>
            </div>
          </div>

          <p className="quote">
            Можешь ждать сколько хочешь... даже через 100 лет если ты
            вернёшься, он всё ещё будет кликать.
          </p>
        </div>
      </section>
    </main>
  );
}