"use client";
import { Product } from "@/sanity.types";
import useCartStore from "@/store";
import { Heart, Repeat2, View } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ProductSideMenu = ({ product }: { product: Product }) => {
  const { favoriteProduct, addToFavorite } = useCartStore();
  const [existingProduct, setExistingProduct] = useState<Product | null>(null);

  useEffect(() => {
    const availableItem = favoriteProduct.find(
      (item) => item?._id === product?._id
    );
    setExistingProduct(availableItem || null);
  }, [product, favoriteProduct]);

  const handleFavorite = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    if (product?._id) {
      addToFavorite(product).then(() => {
        toast.success(
          existingProduct
            ? "Product removed successfully!"
            : "Product added successfully!"
        );
      });
    }
  };
  return (
    <div className="absolute top-4 right-0 translate-x-14 z-20 group-hover:-translate-x-2 transition-transform space-y-2 duration-300">
      <div
        onClick={handleFavorite}
        className={`p-2.5 rounded-sm hover:bg-darkRed hover:text-white hoverEffect ${existingProduct ? "bg-darkRed text-white" : "bg-productBg"}`}
      >
        <Heart size={15} />
      </div>
      <div className="bg-productBg p-2.5 rounded-sm hover:bg-darkRed hover:text-white hoverEffect">
        <View size={15} />
      </div>
      <div className="bg-productBg p-2.5 rounded-sm hover:bg-darkRed hover:text-white hoverEffect">
        <Repeat2 size={15} />
      </div>
    </div>
  );
};

export default ProductSideMenu;
