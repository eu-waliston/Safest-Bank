import React from "react";

const DemoAuthContext = React.createContext(null);

const STORAGE_KEY = "safest-bank-demo-session";

// These credentials are intentionally public and only unlock the local UI demo.
// Never reuse this pattern for production authentication.
const DEMO_CREDENTIALS = {
  identifier: "demo@safestbank.com",
  username: "demo",
  password: "Safest@2026",
};

const DEMO_USER = {
  id: "safest-bank-local-demo",
  name: "Waliston Demo",
  email: DEMO_CREDENTIALS.identifier,
  isDemo: true,
};

const readStoredSession = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const session = JSON.parse(stored);
    return session?.user?.isDemo === true ? session.user : null;
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Browser storage can be disabled; the session can still be used in memory.
    }
    return null;
  }
};

export const DemoAuthProvider = ({ children }) => {
  const [user, setUser] = React.useState(readStoredSession);

  const login = React.useCallback((identifier, password) => {
    const normalizedIdentifier = String(identifier || "").trim().toLowerCase();
    const normalizedPassword = String(password || "");

    const validIdentifier = [
      DEMO_CREDENTIALS.identifier,
      DEMO_CREDENTIALS.username,
    ].includes(normalizedIdentifier);

    if (!validIdentifier || normalizedPassword !== DEMO_CREDENTIALS.password) {
      return false;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user: DEMO_USER, createdAt: new Date().toISOString() })
      );
    } catch {
      // The current tab can still use the demo if browser storage is disabled.
    }

    setUser(DEMO_USER);
    return true;
  }, []);

  const logout = React.useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Clearing in-memory state is still enough for this browser tab.
    }
    setUser(null);
  }, []);

  const value = React.useMemo(
    () => ({ user, isAuthenticated: Boolean(user), isDemo: Boolean(user?.isDemo), login, logout }),
    [user, login, logout]
  );

  return <DemoAuthContext.Provider value={value}>{children}</DemoAuthContext.Provider>;
};

export const useDemoAuth = () => {
  const context = React.useContext(DemoAuthContext);
  if (!context) {
    throw new Error("useDemoAuth must be used inside DemoAuthProvider");
  }
  return context;
};

export const DEMO_LOGIN = {
  email: DEMO_CREDENTIALS.identifier,
  username: DEMO_CREDENTIALS.username,
  password: DEMO_CREDENTIALS.password,
};
