export type DemoUser = {
  name: string;
  email: string;
  password: string;
};

export type DemoSession = Pick<DemoUser, "name" | "email">;

const USERS_KEY = "northstar-demo-users";
const SESSION_KEY = "northstar-demo-session";

function isDemoUser(value: unknown): value is DemoUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    typeof user.password === "string"
  );
}

function isDemoSession(value: unknown): value is DemoSession {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;
  return typeof session.name === "string" && typeof session.email === "string";
}

function readUsers(): DemoUser[] {
  const storedUsers = window.localStorage.getItem(USERS_KEY);
  if (!storedUsers) {
    return [];
  }

  const parsedUsers: unknown = JSON.parse(storedUsers);
  if (!Array.isArray(parsedUsers) || !parsedUsers.every(isDemoUser)) {
    throw new Error("Saved account data is invalid. Clear this site's storage and try again.");
  }

  return parsedUsers;
}

function saveSession(user: DemoUser): void {
  const session: DemoSession = { name: user.name, email: user.email };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event("northstar-session-change"));
}

export function register(name: string, email: string, password: string): void {
  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }

  const user = { name: name.trim(), email: normalizedEmail, password };
  window.localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  saveSession(user);
}

export function signIn(email: string, password: string): void {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readUsers().find(
    (account) => account.email === normalizedEmail && account.password === password,
  );

  if (!user) {
    throw new Error("The email or password you entered is incorrect.");
  }

  saveSession(user);
}

export function parseSession(storedSession: string | null): DemoSession | null {
  if (!storedSession) {
    return null;
  }

  const session: unknown = JSON.parse(storedSession);
  if (!isDemoSession(session)) {
    throw new Error("Saved session data is invalid. Sign in again.");
  }

  return session;
}

export function signOut(): void {
  window.localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event("northstar-session-change"));
}
