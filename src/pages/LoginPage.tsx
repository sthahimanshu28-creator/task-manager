
import { useState, type FormEvent } from 'react';
import {
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { useAuthStore } from '../store/authStore';

function LoginPage() {
  const login = useAuthStore((state) => state.login);

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const success = login(username, password);

    if (success) {
      setError('');
      navigate(from, { replace: true });
    } else {
      setError('Please enter both username and password.');
    }
  };

  return (
    <main className="login-page">
      <section className="login-container">
        <h2>Personal Task Manager</h2>
        <h3>Login</h3>

        <form onSubmit={handleSubmit}>
          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>Enter any non-empty username and password.</p>
      </section>
    </main>
  );
}

export default LoginPage;
