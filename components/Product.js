import Image from 'next/image';

export default function Product({ product }) {
  const { name, description, price, image, category } = product;

  // 定义一个万能的 Base64 占位图（浅蓝色背景，带文字）
  const fallbackImage = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='250' height='250' viewBox='0 0 250 250'><rect width='250' height='250' fill='%23e2e8f0'/><text x='50%25' y='50%25' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle' dy='.3em'>${name}</text></svg>`;

  return (
    <div className="max-w-[250px] rounded overflow-hidden shadow-lg bg-white flex flex-col h-full border border-gray-200">
      <div className="relative w-[250px] h-[250px] bg-gray-100">
        <Image
          // 如果 image 链接报 403，这里会尝试加载，
          // 我们暂时直接把 src 换成 fallbackImage 来测试
          src={image || fallbackImage}
          alt={name}
          width={250}
          height={250}
          style={{ objectFit: 'cover' }}
          // 防止因为 403 导致的破图图标，可以加个错误处理
          onError={(e) => {
            e.currentTarget.src = fallbackImage;
          }}
          unoptimized={true} // 绕过 Next.js 的图片优化服务，直接加载
        />
      </div>

      <div className="px-6 py-4 flex-grow">
        <div className="font-bold text-xl mb-2 text-gray-800">{name}</div>
        <p className="text-gray-600 text-sm mb-4 h-10 overflow-hidden">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-green-600 font-bold text-xl">${price}</span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            {category?.name}
          </span>
        </div>
      </div>
    </div>
  );
}