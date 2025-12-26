// app/login/page.tsx
import LoginForm from '../components/loginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded shadow">
        <h2 className="text-3xl font-bold text-center">Traffic Management System</h2>
        <LoginForm />
      </div>
    </div>
  );
}