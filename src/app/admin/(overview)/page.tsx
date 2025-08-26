import { Suspense } from "react";
import {CardSkeleton} from "../_ components/skeletons";
import SalesCard from "../_ components/salesCard";
import UsersCard from "@/app/admin/_ components/usersCard";
import ProductsCard from "@/app/admin/_ components/productsCard";

export default async function AdminDashboard(){
  return(
    <div className="flex flex-col gap-5">
      <Suspense fallback={<CardSkeleton/>}>
        <ProductsCard />
      </Suspense>
      <Suspense fallback={<CardSkeleton />}>
        <UsersCard />
      </Suspense>
      <Suspense fallback={<CardSkeleton />}>
        <SalesCard />
      </Suspense>
    </div>
  );
}