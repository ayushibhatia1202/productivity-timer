import React from "react";

export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-2">404</h1>
        <p className="text-gray-500 mb-4">Page not found</p>
        <a
          href="/"
          className="text-teal-600 underline hover:text-teal-800 transition"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
