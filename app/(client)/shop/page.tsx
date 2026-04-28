import Shop from "@/components/shopPage/Shop";
import { getAllCategories } from "@/sanity/helpers";
import { getAllBrands } from "@/sanity/queries";

const ShopPage = async () => {
  const categories = await getAllCategories();
  const brands = await getAllBrands();
  return (
    <div className="py-10 bg-productBg">
      <Shop categories={categories} brands={brands} />
    </div>
  );
};

export default ShopPage;
