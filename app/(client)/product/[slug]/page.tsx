import AddToCartButton from "@/components/AddToCartButton";
import Container from "@/components/Container";
import FavoriteButton from "@/components/FavoriteButton";
import ImageView from "@/components/new/ImageView";
import PriceView from "@/components/PriceView";
import ProductCharacteristics from "@/components/ProductCharacteristics";
import ProductsDetails from "@/components/ProductsDetails";
import { getProductBySlug } from "@/sanity/helpers";
import { notFound } from "next/navigation";
import React from "react";
import { FaRegQuestionCircle } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import { RxBorderSplit } from "react-icons/rx";
import { TbTruckDelivery } from "react-icons/tb";

const ProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return notFound();
  }

  return (
    <div>
      <Container>
        <div className="flex flex-col md:flex-row gap-10 py-10">
          {product?.images && (
            <ImageView images={product?.images} isStock={product?.stock} />
          )}
          <div className="w-full md:w-1/2 flex flex-col gap-5">
            <div>
              <p className="text-4xl font-bold mb-2">{product?.name}</p>
              <PriceView
                price={product?.price}
                discount={product?.discount}
                className="text-lg font-bold"
              />
            </div>

            <p
              className={`w-24 text-center text-sm py-2.5 font-semibold rounded-lg ${product?.stock === 0 ? "bg-red-100 text-red-600" : "text-green-600 bg-green-100"}`}
            >
              {(product?.stock as number) > 0 ? "In Stock" : "Out of Stock"}
            </p>

            <p className="text-sm text-gray-600 tracking-wide">
              {product?.description}
            </p>
            <div className="flex items-center gap-2.5 lg:gap-5">
              <AddToCartButton product={product} />
              <FavoriteButton showProduct={true} product={product} />
            </div>
            <ProductCharacteristics product={product} />
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-b-gray-200 py-5 -mt-2">
              <div className="flex items-center gap-2 text-sm text-black hover:text-red-600 hoverEffect">
                <RxBorderSplit className="text-lg" />
                <p>Compare color</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-black hover:text-red-600 hoverEffect">
                <FaRegQuestionCircle className="text-lg" />
                <p>Ask a question</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-black hover:text-red-600 hoverEffect">
                <TbTruckDelivery className="text-lg" />
                <p>Delivery & Return</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-black hover:text-red-600 hoverEffect">
                <FiShare2 className="text-lg" />
                <p>Share</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <div className="border border-darkBlue/20 text-center p-3 hover:border-darkBlue hoverEffect rounded-md">
                <p className="text-base font-semibold text-black">
                  Free Shipping
                </p>
                <p className="text-sm text-gray-500">
                  Free shipping over order $120
                </p>
              </div>
              <div className="border border-darkBlue/20 text-center p-3 hover:border-darkBlue hoverEffect rounded-md">
                <p className="text-base font-semibold text-black">
                  Flexible Payment
                </p>
                <p className="text-sm text-gray-500">
                  Pay with Multiple Credit Cards
                </p>
              </div>
            </div>
          </div>
        </div>
        <ProductsDetails />
      </Container>
    </div>
  );
};

export default ProductPage;
