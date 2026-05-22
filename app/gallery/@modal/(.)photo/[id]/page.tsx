// app/gallery/@modal/(.)photo/[id]/page.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useEffect,use } from 'react';
import {photos} from '@/gallery/photosData'

interface PhotoPageProps {
  params: Promise<{ id: string }>;
}

// 获取照片数据（可以使用 Server Component）
function getPhoto(id: string) {
  
  return photos[Number(id)];
}

export default  function InterceptedPhotoPage({ params }: PhotoPageProps) {

  const router = useRouter();
  const photo = getPhoto(use(params).id);
  
  // 阻止背景滚动
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.6)]">
      <div className="relative max-w-4xl w-full mx-4">
        {/* 关闭按钮 */}
        <button
          onClick={() => router.back()}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 text-3xl"
        >
          ✕
        </button>
        
        {/* 照片内容 */}
        <div className="bg-white rounded-lg overflow-hidden">
          <img
            src={photo.src}
            alt={photo.title}
            className="w-full h-auto"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2">{photo.title}</h2>
            <p className="text-gray-600 mb-2">作者：{photo.author}</p>
            <p className="text-gray-700">{photo.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}