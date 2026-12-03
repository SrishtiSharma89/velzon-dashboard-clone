import './AuthLayout.css';

function AuthLayout({ children }) {
  return (
    <div className="auth-page">

      <div className="auth-hero">
        <div className="auth-brand">
          <h1>VELZON</h1>
          <p>Premium Admin & Dashboard Template</p>
        </div>
      </div>

      <main className="auth-main">
        {children}
      </main>

      <footer className="auth-footer">
        © 2026 Velzon. Crafted with <span>♥</span> by Themesbrand
      </footer>

    </div>
  );
}

export default AuthLayout;