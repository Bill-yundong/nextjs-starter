import Image from 'next/image';
import { useState } from 'react';

export default function Product({ product }) {
  const { name, description, price, image, category } = product;
  const [imageError, setImageError] = useState(false);
  
  // 判断是否有有效的图片URL（支持本地和外部http/https）
  const hasValidImageUrl = image && image.trim() !== '';
  const isLocalImage = hasValidImageUrl && image.startsWith('/images/');
  const isExternalImage = hasValidImageUrl && (image.startsWith('http://') || image.startsWith('https://'));
  
  // 使用本地默认图片作为兜底
  const defaultImage = '/images/shirt.jpg';
  
  // 优先使用用户提供的图片，失败则用默认图片
  const imageSrc = hasValidImageUrl && !imageError ? image : defaultImage;
  
  // 显示暂无图片文案的条件：没有图片URL 或 图片加载失败
  const showNoImageText = !hasValidImageUrl || imageError;

  return (
    <div
      className="max-w-[250px] rounded overflow-hidden shadow-lg"
      key={product.id}
    >
      <div className="relative w-full h-[250px] bg-gray-100">
        <Image
          className="w-full"
          width={250}
          height={250}
          objectFit="cover"
          src={imageSrc}
          alt={name}
          onError={() => setImageError(true)}
          unoptimized={isExternalImage}
        />
        {/* 仅当图片为空或加载失败时显示提示文案 */}
        {showNoImageText && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 bg-opacity-80">
            <span className="text-gray-500 text-sm">暂无图片</span>
          </div>
        )}
      </div>
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">{description}</p>
        <p className="text-gray-900 text-xl">${price}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          {category.name}
        </span>
      </div>
    </div>
  );
}
