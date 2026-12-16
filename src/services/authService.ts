const VALID_USERNAME = 'w2122002@westminster.ac.uk';
const VALID_PASSWORD = 'Nepal@123#';

export function login(username: string, password: string): boolean {
  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    localStorage.setItem('authToken', 'task-manager-demo-token');
    return true;
  }

  return false;
}

export function logout(): void {
  localStorage.removeItem('authToken');
}

export function isAuthenticated(): boolean {
  return localStorage.getItem('authToken') !== null;
}