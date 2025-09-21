import CatSliderComp from "@/components/sliders-comps/CatSliderComp";
import MainSlider from "@/components/sliders-comps/MainSlider";
import { getCategories } from "./actions/categories.action";
import { getProducts } from "./actions/products.action";
import ProductsGridSystem from "@/components/products-comps/ProductsGridSystem";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions);

  // Redirect to login if not authenticated
  if (!session) {
    redirect("/login");
  }

  const categoryResponse = await getCategories();
  const productsResponse = await getProducts();

  return (
    <>
      <MainSlider />
      <div className="my-5">
        <CatSliderComp category={categoryResponse.data} />
      </div>
      <ProductsGridSystem products={productsResponse.data} />
    </>
  );
}
