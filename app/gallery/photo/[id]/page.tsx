// app/gallery/@modal/(.)photo/[id]/page.tsx
// 'use client';


import { use } from 'react';
import {photos} from '@/gallery/photosData'
import Button from './Button';
import type { Metadata,ResolvingMetadata  } from 'next';
 
interface PhotoPageProps {
  params: Promise<{ id: string }>;
}
type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const id = (await params).id;
  return {
    title: `莫文蔚-${id}`,
    description: `莫文蔚-${id}详细`,
    // openGraph: {
    //   title: post.title,
    //   description: post.excerpt,
    //   images: [post.coverImage],
    // },
  };
}

// 获取照片数据（可以使用 Server Component）
function getPhoto(id: string) {
  
  return photos[Number(id)];
}

export default  function InterceptedPhotoPage({ params }: PhotoPageProps) {

  
  const photo = getPhoto(use(params).id);
  
  
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.6)]">
      <div className="relative max-w-4xl w-full mx-4">
        {/* 关闭按钮 */}
        <Button />        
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