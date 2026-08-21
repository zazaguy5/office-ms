import '../src/index.css';

import { StrictMode, useState, type MouseEventHandler } from "react";
import { useNavigate, BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { createRoot } from "react-dom/client";
import { HomePage } from './pages/home_page';

function MyButton({ title, onClick }: { title: string, onClick: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <button type="button" className='text-white cursor-pointer bg-brand box-border border border-transparent hover:bg-brand-strong shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none' onClick={onClick}>{title}</button>
  );
}

export interface User {
  id: string,
  name: string
}

export interface ApiResponseStucture {
  user: User,
  access_token: string,
  refresh_token: string
}


export default function MyApp() {
  const [, setData] = useState<ApiResponseStucture>();
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleUsername = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value);
  };

  const handlePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  async function login(username: string, password: string) {
    try {
      setIsloading(true);
      const response = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username: username, password: password }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data: ApiResponseStucture = await response.json();
      console.log(`access_token: ${data.access_token}`);
      setData(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsloading(false);
    }
  }

  if (isLoading) return <div className="spinner">Loading data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <p className="text-3xl font-bold text-black-200">กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ</p>
      <br />

      <label htmlFor="username">Username:</label>
      <div className="flex shadow-xs rounded-base p-2">
        <span className="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-default-medium border-e-0 rounded-s-base">
          <img className='w-8 h-8' src="/images/user.png" />
        </span>
        <input id="username" type="text" value={username} onChange={handleUsername} className="rounded-none rounded-e-base block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" placeholder="username" />
      </div>

      <label htmlFor="password">Password:</label>
      <div className="flex shadow-xs rounded-base p-2">
        <span className="inline-flex items-center px-3 text-sm text-body bg-neutral-tertiary border rounded-e-0 border-default-medium border-e-0 rounded-s-base">
          <img className='w-8 h-8' src="/images/lock.png" />
        </span>
        <input id="password" type="password" value={password} onChange={handlePassword} className="rounded-none rounded-e-base block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand placeholder:text-body" placeholder="password" />
      </div>
      <br />
      <MyButton title="เข้าสู่ระบบ" onClick={ async () => {
        console.log(`accname: ${username}, password: ${password}`);
        await login(username, password);
        navigate('/home');
      }} />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<MyApp />} />
        <Route path='/' element={<Navigate to='/login' replace />} />
        <Route path='/home' element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);