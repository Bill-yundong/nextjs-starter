export default function Product({ product }) {
  const { name, description, price, image, category } = product;
  const productImage = (image && image.trim()) ? image : 'https://via.placeholder.com/250x250/e0e0e0/999999?text=No+Image';

  return (
    <div
      className="max-w-[250px] rounded overflow-hidden shadow-lg"
      key={product.id}
    >
      <img
        className="w-full h-[250px] object-cover"
        src={productImage}
        alt={name}
      />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">{description}</p>
        <p className="text-gray-900 text-xl">${price}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          {category?.name || 'Uncategorized'}
        </span>
      </div>
    </div>
  );
}
