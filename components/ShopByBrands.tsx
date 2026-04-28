import React from "react";
import Container from "./Container";
import { getAllBrands } from "@/sanity/queries";
import Title from "./Title";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

const ShopByBrands = async () => {
  const brands = await getAllBrands();

  return (
    <Container className="mt-10 lg:mt-20">
      <div className="flex items-center gap-5 justify-between mb-5">
        <Title className="text-2xl">Shop By Brands</Title>
        <Link
          href={"/shop"}
          className="text-sm font-semibold tracking-wide hover:text-darkRed hoverEffect"
        >
          View all
        </Link>
      </div>
      <div className="flex items-center gap-2.5 justify-between">
        {brands?.map((brand) => (
          <Link
            key={brand?._id}
            href={{
              pathname: "/shop",
              query: { brand: brand?.slug?.current },
            }}
            className="bg-white w-36 h-24 flex items-center justify-center rounded-md overflow-hidden hover:shadow-lg shadow-darkRed/20 hoverEffect"
          >
            {brand?.image && (
              <Image
                src={urlFor(brand?.image).url()}
                alt="brandImage"
                width={250}
                height={250}
                className="w-32 h-20 object-contain"
              />
            )}
          </Link>
        ))}
      </div>
    </Container>
  );
};

export default ShopByBrands;
