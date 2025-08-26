import db from "@/app/db/db";
import BasicCard from "./card";

async function getProductsData(){
  const [activeProducts, inactiveProducts] = await Promise.all([
    db.product.count({where: {isAvailableForPurchase: true}}),
    db.product.count({where: {isAvailableForPurchase: false}})
  ])
  return {
    activeProducts,
    inactiveProducts
  }
}
export default async function ProductsCard(){
  const productData = await getProductsData();
  return  <BasicCard title="Products" subtitle={`${productData.inactiveProducts} Inactive`} description={`${productData.activeProducts} Active`}/>
}