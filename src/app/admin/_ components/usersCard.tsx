import db from "@/app/db/db";
import BasicCard from "./card";

async function getUserData(){
  const [users , orders] = await Promise.all([
    db.user.count(),
    db.order.aggregate({
      _sum: { pricePaidInCents: true }
    })
  ]);

  return { 
    users,
    averageValuePerUser: users === 0 ? 0 : (orders._sum.pricePaidInCents || 0) / users / 100
  }
}

export default async function UsersCard(){
  const userData = await getUserData();
  return <BasicCard title="Customers" subtitle={`$ ${(userData.averageValuePerUser).toString()} Average value`} description={(userData.users).toString()}/>
}