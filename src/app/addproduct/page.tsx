"use client";
import { supabase } from "@/utils/createClient";
import React, { useState } from "react";

const Page = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const addProduct = async () => {
    // Input validation
    if (!name || !price || !desc) {
      setErrorMessage("All fields are required.");
      return;
    }

    // Reset error message if inputs are valid
    setErrorMessage("");

    setLoading(true);

    try {
      const parsedPrice = parseFloat(price);

      const { error } = await supabase
        .from("products")
        .insert({ name, price: parsedPrice, desc });

      if (error) {
        setErrorMessage(
          "There was an issue adding the product. Please try again."
        );
        console.log(error);
      } else {
        // Clear form inputs after successful insertion
        setName("");
        setDesc("");
        setPrice("");
      }
    } catch (error) {
      setErrorMessage("There was an unexpected error. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10 px-8">
      <h1 className="text-3xl mb-5 font-semibold">Add products</h1>
      <div className="border rounded-lg border-neutral-700 p-5">
        {/* Form Fields */}
        <div className="flex w-full gap-4 justify-between items-center">
          <div className="gap-1 w-2/4 flex flex-col">
            <h4>Product name</h4>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="py-1.5 w-full border border-neutral-600 outline-hidden rounded-lg px-4"
              placeholder="Enter product name"
              type="text"
            />
          </div>
          <div className="gap-1 w-2/4 flex flex-col">
            <h4>Product price</h4>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="py-1.5 w-full border border-neutral-600 outline-hidden rounded-lg px-4"
              placeholder="Enter product price"
              type="number"
            />
          </div>
        </div>

        <div className="mt-4">
          <h4 className="mb-1">Product details</h4>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Enter product description"
            className="py-1.5 border border-neutral-600 outline-hidden rounded-lg px-4 h-40 w-full"
          ></textarea>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
        )}

        {/* Submit Button */}
        <button
          onClick={addProduct}
          className="py-2 bg-orange-500 rounded-lg px-5 shadow-[3px_3px_#000] text-white mt-4"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add product"}
        </button>
      </div>
    </div>
  );
};

export default Page;
