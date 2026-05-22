'use client';

import { useState, useEffect } from 'react';
import {baseUrl} from "@l/api/config";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 组件挂载时获取数据
    fetch(`${baseUrl}/api/client?name=细数年华似流水`)
      .then(async(res) => {
        console.log(res,"res");
        if (!res.ok) {
          throw new Error('Failed to fetch');
        }
        const data = await res.json();
        console.log(data,"res.json()");
        return data;
      })
      .then(data => {
        console.log(data,"data");
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>加载中...</div>;
  if (error) return <div>错误: {error}</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  );
}