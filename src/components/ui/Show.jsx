import React from "react";
import { useGetApi } from "../../hooks/api";
// If using react-icons/fa
import {
  FaClock,
  FaUsers,
  FaStar,
  FaFireAlt,
  FaUtensils,
  FaTag,
  FaUserTie,
  FaExclamationCircle,
} from "react-icons/fa";

const Show = () => {
  const { data, isLoading, isError, error } = useGetApi();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg font-medium">
            Loading delicious recipes...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-lg shadow-lg max-w-md">
          <div className="flex items-center">
            <FaExclamationCircle className="h-8 w-8 text-red-500 mr-4" />
            <h1 className="text-xl font-bold text-red-800">
              Error Loading Recipes
            </h1>
          </div>
          <p className="mt-4 text-red-600">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            🍳 Delicious Recipes
          </h1>
          <p className="text-gray-600 text-lg">
            Discover {data.total} amazing recipes from around the world
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center bg-white px-4 py-2 rounded-full shadow">
              <FaUtensils className="h-4 w-4 mr-2 text-orange-500" />
              <span>
                Showing {data.recipes.length} of {data.total}
              </span>
            </div>
            <div className="flex items-center bg-white px-4 py-2 rounded-full shadow">
              <FaUserTie className="h-4 w-4 mr-2 text-orange-500" />
              <span>Various Cuisines</span>
            </div>
          </div>
        </header>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Recipe Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-800">
                    {recipe.difficulty}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaStar
                    className="h-4 w-4 text-yellow-500 mr-1"
                    fill="#fbbf24"
                  />
                  <span className="text-sm font-semibold text-gray-800">
                    {recipe.rating} ({recipe.reviewCount})
                  </span>
                </div>
              </div>

              {/* Recipe Content */}
              <div className="p-5">
                {/* Title and Cuisine */}
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                    {recipe.name}
                  </h2>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaUserTie className="h-4 w-4 mr-1 text-orange-500" />
                    <span className="font-medium">{recipe.cuisine}</span>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="flex items-center bg-gray-50 p-2 rounded-lg">
                    <FaClock className="h-4 w-4 mr-2 text-blue-500" />
                    <div>
                      <p className="text-xs text-gray-500">Total Time</p>
                      <p className="font-semibold text-gray-800">
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center bg-gray-50 p-2 rounded-lg">
                    <FaUsers className="h-4 w-4 mr-2 text-green-500" />
                    <div>
                      <p className="text-xs text-gray-500">Servings</p>
                      <p className="font-semibold text-gray-800">
                        {recipe.servings}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center bg-gray-50 p-2 rounded-lg">
                    <FaFireAlt className="h-4 w-4 mr-2 text-red-500" />
                    <div>
                      <p className="text-xs text-gray-500">Calories</p>
                      <p className="font-semibold text-gray-800">
                        {recipe.caloriesPerServing}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center bg-gray-50 p-2 rounded-lg">
                    <FaClock className="h-4 w-4 mr-2 text-purple-500" />
                    <div>
                      <p className="text-xs text-gray-500">Cook Time</p>
                      <p className="font-semibold text-gray-800">
                        {recipe.cookTimeMinutes} min
                      </p>
                    </div>
                  </div>
                </div>

                {/* Meal Types */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Meal Types:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recipe.mealType.map((type, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Tags:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recipe.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full flex items-center"
                      >
                        <FaTag className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Ingredients Preview */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Key Ingredients:
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {recipe.ingredients.slice(0, 3).join(", ")}
                    {recipe.ingredients.length > 3 && "..."}
                  </p>
                </div>

                {/* View Details Button */}
                <button
                  className="w-full mt-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  onClick={() => {
                    // You can implement modal or navigation here
                    console.log("Viewing recipe:", recipe.id);
                  }}
                >
                  View Recipe Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-orange-600">
                {data.total}
              </div>
              <p className="text-gray-600 mt-2">Total Recipes Available</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-green-600">
                {data.recipes.length}
              </div>
              <p className="text-gray-600 mt-2">Currently Displayed</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-blue-600">
                {data.limit}
              </div>
              <p className="text-gray-600 mt-2">Recipes per Page</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show;
