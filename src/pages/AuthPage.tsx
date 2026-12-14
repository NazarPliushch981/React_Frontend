import { Link } from "react-router-dom";
import "./AuthPage.css";

interface AuthPageProps {
  mode: "login" | "register";
}

function AuthPage({ mode }: AuthPageProps) {
  const isRegister = mode === "register";

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-intro">
          <Link className="auth-brand" to="/">
            <span className="auth-brand-icon" aria-hidden="true">♫</span>
            NextSpoteeq
          </Link>
          <div className="auth-intro-copy">
            <span className="auth-eyebrow">Твоя музика. Твій простір.</span>
            <h1>Знайди свій наступний улюблений трек.</h1>
            <p>Увійди або створи акаунт, щоб бути ближче до музики.</p>
          </div>
          <div className="auth-note" aria-hidden="true">♫</div>
        </div>

        <div className="auth-form-section">
          <span className="auth-eyebrow">
            {isRegister ? "Приєднуйся до нас" : "Раді бачити знову"}
          </span>
          <h2 id="auth-title">{isRegister ? "Створити акаунт" : "Вхід"}</h2>
          <p className="auth-description">
            {isRegister
              ? "Заповни дані, щоб створити свій акаунт."
              : "Введи дані свого акаунта, щоб продовжити."}
          </p>

          <form
            className="auth-form"
            noValidate
            onSubmit={(event) => event.preventDefault()}
          >
            {isRegister && (
              <div className="auth-field">
                <label htmlFor="fullName">Ім’я</label>
                <input
                  autoComplete="name"
                  id="fullName"
                  name="fullName"
                  placeholder="Твоє ім’я"
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="email">Електронна пошта</label>
              <input
                autoComplete="email"
                id="email"
                name="email"
                placeholder="name@example.com"
                required
                type="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Пароль</label>
              <input
                autoComplete={isRegister ? "new-password" : "current-password"}
                id="password"
                minLength={8}
                name="password"
                placeholder="Щонайменше 8 символів"
                required
                type="password"
              />
            </div>

            {isRegister && (
              <div className="auth-field">
                <label htmlFor="confirmPassword">Підтверди пароль</label>
                <input
                  autoComplete="new-password"
                  id="confirmPassword"
                  minLength={8}
                  name="confirmPassword"
                  placeholder="Введи пароль ще раз"
                  required
                  type="password"
                />
              </div>
            )}

            <button className="auth-submit" type="submit">
              {isRegister ? "Створити акаунт" : "Увійти"}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Вже маєш акаунт?" : "Ще не маєш акаунта?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Увійти" : "Зареєструватися"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default AuthPage;
