
export default function Home() {


  return (
    <div className="app-main" >
      <header className="app-header">
        <h1>WindDown</h1>
        <p>Welcome, User.</p>
      </header>

      <section
        className="thoughts-list"
        style={{
          backgroundColor: thoughts.length === 0
            ? 'var(--bg-main)'
            : '',

          border: thoughts.length === 0
          ? '1px solid var(--border-color)'
          : 'none',
        }}
      >
        <p>No thoughts yet.</p>
      </section>
    </div>
  );
}
