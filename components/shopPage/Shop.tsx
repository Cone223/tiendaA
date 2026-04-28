"use client";
import {
  BRANDS_QUERYResult,
  CATEGORIES_QUERYResult,
  PRODUCTS_QUERYResult,
} from "@/sanity.types";
import { client } from "@/sanity/lib/client";
import React, { useEffect, useState } from "react";
import Container from "../Container";
import Title from "../Title";
import CategoryList from "./CategoryList";
import { Loader2 } from "lucide-react";
import ProductCard from "../ProductCard";
import NoProductAvailable from "../new/NoProductAvailable";
import BrandList from "./BrandList";
import { useSearchParams } from "next/navigation";

interface Props {
  categories: CATEGORIES_QUERYResult;
  brands: BRANDS_QUERYResult;
}

const Shop = ({ categories, brands }: Props) => {
  const searchParams = useSearchParams();
  const brandParams = searchParams?.get("brand");

  const [products, setProducts] = useState<PRODUCTS_QUERYResult>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(
    brandParams || null
  );

  const fetchProducts = async () => {
    setLoading(true);
    try {
      //   const query = `*[_type=="product"] | order(name asc)`;
      const query = `
      *[_type == 'product' && (!defined($selectedCategory) || references(*[_type == "category" && slug.current == $selectedCategory]._id)) && (!defined($selectedBrand) || references(*[_type == "brand" && slug.current == $selectedBrand]._id))] 
      | order(name asc) {
        ...,"categories": categories[]->title
      }
    `;
      const data = await client.fetch(
        query,
        {
          selectedCategory,
          selectedBrand,
        },
        { next: { revalidate: 0 } }
      );
      setProducts(data);
    } catch (error) {
      console.log("Shop product fetching Error", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedBrand]);

  return (
    <Container>
      <Title className="mb-5 underline underline-offset-4 decoration-[1px] text-base uppercase tracking-wide">
        Get the products as your needs
      </Title>
      <div className="flex flex-col md:flex-row gap-5">
        <div className="min-w-72 space-y-5">
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
          <BrandList
            brands={brands}
            setSelectedBrand={setSelectedBrand}
            selectedBrand={selectedBrand}
          />
        </div>
        <div className="flex-1 ">
          {loading ? (
            <div className="p-20 flex flex-col gap-2 items-center justify-center bg-white">
              <Loader2 className="w-10 h-10 text-darkRed animate-spin" />
              <p className="font-semibold tracking-wide text-base">
                Product is loading . . .
              </p>
            </div>
          ) : products?.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {products?.map((product) => (
                <ProductCard key={product?._id} product={product} />
              ))}
            </div>
          ) : (
            <NoProductAvailable className="bg-white mt-0" />
          )}
        </div>
      </div>
    </Container>
  );
};

export default Shop;
