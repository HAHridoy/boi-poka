import React from "react";

export default function SingleBook({ book }) {
  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
      <figure className="px-4 pt-4">
        <img
          src={image}
          alt={bookName}
          className="rounded-lg h-64 object-cover w-full"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg">{bookName}</h2>

        <p className="text-sm text-gray-600">
          By <span className="font-semibold">{author}</span>
        </p>

        <div className="flex justify-between items-center my-2">
          <span className="badge badge-primary">{category}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="font-bold">{rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span key={index} className="badge badge-ghost text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="text-sm space-y-1 mb-3">
          <p>
            <span className="font-semibold">Publisher:</span> {publisher}
          </p>
          <p>
            <span className="font-semibold">Pages:</span> {totalPages}
          </p>
          <p>
            <span className="font-semibold">Year:</span> {yearOfPublishing}
          </p>
        </div>

        <p className="text-sm line-clamp-3 text-gray-700 mb-3">{review}</p>

        <div className="card-actions justify-end">
          <button className="btn btn-primary">Read More</button>
        </div>
      </div>
    </div>
  );
}
