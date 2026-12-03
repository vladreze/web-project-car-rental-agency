import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/Header.module.css";

const NAV_ITEMS = [
  { to: "#catalog", label: "Cars", section: "cars" },
  { to: "#gallery", label: "Gallery", section: "gallery" },
  { to: "#contacts", label: "Contacts", section: "contacts" },
];

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem("velore-profile") || "null");
  } catch {
    return null;
  }
}

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem("velore-users") || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export default function Header({ activeSection, onSectionChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState(readProfile);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const resetAuthForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAuthMessage("");
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthMessage("");
    setAuthBusy(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const passwordHash = await hashPassword(password);
      const users = readUsers();

      if (authMode === "signup") {
        if (users.some((user) => user.email === normalizedEmail)) {
          setAuthMessage(
            "An account with this email already exists. Please log in.",
          );
          return;
        }
        if (password !== confirmPassword) {
          setAuthMessage("The passwords do not match.");
          return;
        }

        const nextUser = {
          id: `user-${Date.now()}`,
          name: name.trim(),
          email: normalizedEmail,
          phone: phone.trim(),
          passwordHash,
        };
        localStorage.setItem(
          "velore-users",
          JSON.stringify([...users, nextUser]),
        );
        const nextProfile = {
          name: nextUser.name,
          email: nextUser.email,
          phone: nextUser.phone,
        };
        localStorage.setItem("velore-profile", JSON.stringify(nextProfile));
        setProfile(nextProfile);
        setAuthOpen(false);
        resetAuthForm();
        return;
      }

      const user = users.find(
        (entry) =>
          entry.email === normalizedEmail &&
          entry.passwordHash === passwordHash,
      );
      if (!user) {
        setAuthMessage("Email or password is incorrect.");
        return;
      }

      const nextProfile = {
        name: user.name,
        email: user.email,
        phone: user.phone,
      };
      localStorage.setItem("velore-profile", JSON.stringify(nextProfile));
      setProfile(nextProfile);
      setAuthOpen(false);
      resetAuthForm();
    } catch {
      setAuthMessage(
        "Could not save your account in this browser. Please check browser storage settings.",
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const signOut = () => {
    localStorage.removeItem("velore-profile");
    setProfile(null);
    setAuthOpen(false);
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        what the c*r
      </Link>

      <nav
        id="main-nav"
        className={`${styles.nav} ${isOpen ? styles.open : ""}`}
        aria-label="Main"
      >
        <ul className={styles.menu}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onSectionChange(item.section);
                }}
                className={
                  activeSection === item.section ? styles.active : styles.link
                }
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.actions}>
        <button
          className={styles.userButton}
          aria-label={profile ? `Signed in as ${profile.name}` : "Account"}
          type="button"
          onClick={() => {
            setAuthMode("login");
            setAuthMessage("");
            setAuthOpen(true);
          }}
        >
          {profile ? (
            <span className={styles.avatar}>
              {profile.name.slice(0, 1).toUpperCase()}
            </span>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          )}
        </button>
        {profile && <span className={styles.profileName}>{profile.name}</span>}

        {authOpen && (
          <div
            className={styles.authBackdrop}
            onClick={() => setAuthOpen(false)}
          >
            <section
              className={styles.authDialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="auth-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className={styles.authClose}
                type="button"
                onClick={() => setAuthOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
              <h2 id="auth-title">
                {profile ? `Hello, ${profile.name}` : "Welcome back"}
              </h2>
              {profile ? (
                <>
                  <p className={styles.profileDetails}>
                    {profile.email}
                    {profile.phone ? ` · ${profile.phone}` : ""}
                  </p>
                  <button
                    className={styles.signOut}
                    type="button"
                    onClick={signOut}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <p>
                    {authMode === "login"
                      ? "Log in to manage your profile and bookings."
                      : "Create an account to save your details and make booking requests easier."}
                  </p>
                  <form className={styles.authForm} onSubmit={handleAuthSubmit}>
                    {authMode === "signup" && (
                      <>
                        <label htmlFor="profile-name">Full name</label>
                        <input
                          id="profile-name"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Your full name"
                          required
                        />
                        <label htmlFor="profile-phone">Phone number</label>
                        <input
                          id="profile-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          placeholder="+380 ..."
                          required
                        />
                      </>
                    )}
                    <label htmlFor="profile-email">Email</label>
                    <input
                      id="profile-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                    <label htmlFor="profile-password">Password</label>
                    <input
                      id="profile-password"
                      type="password"
                      autoComplete={
                        authMode === "login"
                          ? "current-password"
                          : "new-password"
                      }
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      minLength="8"
                      placeholder="At least 8 characters"
                      required
                    />
                    {authMode === "signup" && (
                      <>
                        <label htmlFor="profile-confirm-password">
                          Confirm password
                        </label>
                        <input
                          id="profile-confirm-password"
                          type="password"
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(event.target.value)
                          }
                          minLength="8"
                          placeholder="Repeat your password"
                          required
                        />
                      </>
                    )}
                    {authMessage && (
                      <p className={styles.authMessage} role="alert">
                        {authMessage}
                      </p>
                    )}
                    <button
                      className={styles.authSubmit}
                      type="submit"
                      disabled={authBusy}
                    >
                      {authBusy
                        ? "Please wait..."
                        : authMode === "login"
                          ? "Login"
                          : "Sign up"}
                    </button>
                  </form>
                  <button
                    className={styles.authSwitch}
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === "login" ? "signup" : "login");
                      resetAuthForm();
                    }}
                  >
                    {authMode === "login"
                      ? "Don't have an account? Let's sign up!"
                      : "Already have an account? Login"}
                  </button>
                </>
              )}
            </section>
          </div>
        )}

        <button
          className={styles.burger}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen((previous) => !previous)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
