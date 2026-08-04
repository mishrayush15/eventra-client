const App = () => {
  return (
    <main className="welcome-page">
      <section className="welcome-hero" aria-labelledby="welcome-title">
        <div className="welcome-hero__copy">
          <h1 id="welcome-title">Welcome</h1>
          <p>Create and manage events easily using eventra</p>

          <div className="welcome-actions" aria-label="Authentication actions">
            <button type="button" className="welcome-button welcome-button--primary">
              Create account
            </button>
            <span className="welcome-divider" aria-hidden="true">
              OR
            </span>
            <button type="button" className="welcome-button welcome-button--secondary">
              Login
            </button>
          </div>
        </div>
      </section>

      <section className="welcome-art" aria-label="Eventra preview illustration">
        <img className="welcome-art__image" src="/welcome.png" alt="Eventra welcome illustration" />
      </section>
    </main>
  )
}

export default App