'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ADMIN'); // default role
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Hardcoded users for frontend testing
    const defaultUser = {
      username: 'user',
      password: '1234',
      role: role, // can be changed via dropdown
    };

    if (username === defaultUser.username && password === defaultUser.password) {
      // Save user in localStorage
      localStorage.setItem('user', JSON.stringify(defaultUser));

      // Redirect based on role
      if (defaultUser.role === 'ADMIN') {
        router.push('/dashboard/admin');
      } else if (defaultUser.role === 'TRAFFIC_MANAGER') {
        router.push('/dashboard/traffic-manager');
      } else if (defaultUser.role === 'CITY_ADMINISTRATOR') {
        router.push('/dashboard/city-administrator');
      } else {
        setError('Driver portal is not available here. Please use the mobile app.');
      }
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block">Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="ADMIN">Admin</option>
          <option value="TRAFFIC_MANAGER">Traffic Manager</option>
          <option value="CITY_ADMINISTRATOR">City Administrator</option>
          <option value="DRIVER">Driver</option>
        </select>
      </div>
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded">
        Login
      </button>
    </form>
  );
}
