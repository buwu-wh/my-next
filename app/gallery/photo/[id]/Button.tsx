'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
export default function Button() {
    const router = useRouter();
    // 阻止背景滚动
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);
    return (
        <button
          onClick={() => router.back()}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 text-3xl"
        >
          ✕
        </button>
    );

}