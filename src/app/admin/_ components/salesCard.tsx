import db from "@/app/db/db";
import BasicCard from "./card";

async function getSalesData(){
  const data = await db.order.aggregate({
    _sum: { pricePaidInCents: true },
    _count: true
  });
  // await wait(2000)

  return {
    amount: (data._sum.pricePaidInCents || 0 ) / 100,
    numberOfSales: data._count
  }
}
export default async function salesCard(){
  const salesData = await getSalesData()
  return <BasicCard title="Sales" subtitle={(salesData.numberOfSales).toString()} description={"$"+(salesData.amount).toString()}/>

    // // <>
    //   <BasicCard title="Sales" subtitle={(salesData.numberOfSales).toString()} description={"$"+(salesData.amount).toString()}/>
    // // </>
}