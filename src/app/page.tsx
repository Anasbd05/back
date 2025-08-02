"use client";
import { supabase } from "@/utils/createClient";
import { useState, useEffect } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  // Fetch products from Supabase
  const addProduct = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(data);
    }
  };

  // Fetch products when the component mounts
  useEffect(() => {
    addProduct();
  }, []);

  // Handle delete (for future implementation)
  const handleDelete = async (id) => {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      console.error("Error deleting product:", error);
    } else {
      setProducts(products.filter((product) => product.id !== id)); // Remove from UI
    }
  };

  return (
    <section className="mt-10 px-8">
      <h1 className="text-3xl font-bold">All products</h1>
      <div className="overflow-x-auto mt-8 rounded border border-gray-300 shadow-sm">
        <table className="min-w-full divide-y-2 divide-gray-200">
          <thead className="ltr:text-left rtl:text-right">
            <tr className="*:font-medium *:text-gray-900">
              <th className="px-3 py-2 whitespace-nowrap">Name</th>
              <th className="px-3 py-2 whitespace-nowrap">Price</th>
              <th className="px-3 py-2 whitespace-nowrap">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="*:text-gray-900 *:first:font-medium"
                >
                  <td className="px-3 py-2 whitespace-nowrap">
                    {product.name}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    ${product.price}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="py-1 px-4 rounded-full bg-red-500 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-3 py-2 text-center">
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
