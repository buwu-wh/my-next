// app/gallery/page.tsx
import Link from 'next/link';
import {photos} from '@/gallery/photosData'
import Image from 'next/image';

export default function GalleryPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 mt-12 xl:mt-48">照片画廊</h1>
      
      <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-1 mb-24 gap-6">
        {photos.map((photo,index) => (
          <Link
            key={photo.id}
            href={`/gallery/photo/${photo.id}`}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-lg shadow-lg h-64">
              <Image
                src={photo.src}
                alt={photo.title}
                priority={index<3?true:false}
                fill
                className="w-full  object-cover transition-transform group-hover:scale-105"
              />            
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                <h3 className="font-semibold">{photo.title}</h3>
                <p className="text-sm">{photo.author}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}