const USERS_KEY = "bqe-users";
const SESSION_KEY = "bqe-session";

export function currentUser() {
  return read(SESSION_KEY, null);
}

export function login({ email, password }) {
  const user = users().find(
    (item) => item.email === cleanEmail(email) && item.password === password.trim()
  );

  if (!user) {
    return { error: "Email o clave incorrectos." };
  }

  return startSession(user);
}

export function register({ name, email, password }) {
  const cleanUser = {
    name: name.trim(),
    email: cleanEmail(email),
    password: password.trim()
  };

  if (!cleanUser.name || !cleanUser.email || !cleanUser.password) {
    return { error: "Completa los datos." };
  }

  if (users().some((user) => user.email === cleanUser.email)) {
    return { error: "Ese email ya esta registrado." };
  }

  localStorage.setItem(USERS_KEY, JSON.stringify([...users(), cleanUser]));
  return startSession(cleanUser);
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

function users() {
  return read(USERS_KEY, []);
}

function startSession(user) {
  const session = { name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { user: session };
}

function cleanEmail(email) {
  return email.trim().toLowerCase();
}

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
