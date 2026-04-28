import React from "react";
import Container from "./Container";
import { getFeaturedCategory } from "@/sanity/queries";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import { GitCompareArrows, Headset, ShieldCheck, Truck } from "lucide-react";
import { Category } from "@/sanity.types";

const extraData = [
  {
    title: "Free Delivery",
    description: "Free shipping over $100",
    icon: <Truck size={45} />,
  },
  {
    title: "Free Return",
    description: "Free shipping over $100",
    icon: <GitCompareArrows size={45} />,
  },
  {
    title: "Customer Support",
    description: "Friendly 27/7 customer support",
    icon: <Headset size={45} />,
  },
  {
    title: "Money Back guarantee",
    description: "Quality checked by our team",
    icon: <ShieldCheck size={45} />,
  },
];

const FeaturedCategory = async () => {
  const featuredCategories = await getFeaturedCategory();

  return (
    <Container className="py-10 lg:py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {featuredCategories?.map((category: Category) => (
          <div
            key={category?._id}
            className="bg-[#F5F5F5] px-5 py-3 flex items-center justify-between gap-4 rounded-md relative group overflow-hidden"
          >
            <div>
              {category?.image && (
                <Image
                  src={urlFor(category?.image).url()}
                  alt="categoryImage"
                  width={100}
                  height={100}
                  className="w-24 h-24 object-cover group-hover:scale-110 hoverEffect"
                />
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold uppercase">
                {category?.title}
              </h3>
              <Link
                href={`/category/${category?.slug?.current}`}
                className="absolute inset-0"
              />
              <p className="text-xs font-bold mt-2">
                Starting at{" "}
                <span className="text-darkRed">${category?.range}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 p-2 md:p-0">
        {extraData?.map((item, index) => (
          <div key={index} className="flex items-center gap-3 group">
            <span className="inline-flex scale-100 group-hover:scale-90 hoverEffect">
              {item?.icon}
            </span>
            <div className="text-sm">
              <p className="text-darkColor font-bold capitalize">
                {item?.title}
              </p>
              <p className="text-lightColor">{item?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default FeaturedCategory;
