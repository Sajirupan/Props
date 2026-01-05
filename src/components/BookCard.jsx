function BookCard({ title, author, description }) {
  return (
    <div className="bg-sky-200 rounded-lg shadow-md p-5 w-72 hover:scale-105 transition-transform">
      <h3 className="text-lg font-semibold text-gray-900 mb-1">
        {title}
      </h3>

      <p className="text-sm font-medium text-gray-600 mb-2">
        Author: {author}
      </p>

      <p className="text-sm text-gray-700">
        {description}
      </p>
    </div>
  );
}

export default BookCard;
