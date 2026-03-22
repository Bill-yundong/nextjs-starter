import Image from 'next/image';

export default function Product({ product }) {
  const { name, description, price, image, category } = product;

  const hasImage = image && image.trim() !== '';
  const isExternalImage = hasImage && (image.startsWith('http://') || image.startsWith('https://'));

  return (
    <div
      className="max-w-[250px] rounded overflow-hidden shadow-lg"
      key={product.id}
    >
      {hasImage ? (
        isExternalImage ? (
          <img
            className="w-full h-[250px] object-cover"
            width={250}
            height={250}
            src={image}
            alt={name}
          />
        ) : (
          <Image
            className="w-full"
            width={250}
            height={250}
            objectFit="cover"
            src={image}
            alt={name}
          />
        )
      ) : (
        <div className="w-[250px] h-[250px] bg-gray-200 flex items-center justify-center">
          <span className="text-gray-500 text-sm">暂无图片</span>
        </div>
      )}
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
