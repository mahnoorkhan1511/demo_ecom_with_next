import PageHeader from "@/app/admin/_ components/pageHeader";
import db from "@/app/db/db";
import { Table, TableCell, TableHead, TableRow, TableBody, IconButton, Menu, MenuItem } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Button from '@mui/material/Button';
import { cyan } from "@mui/material/colors";
import Link from "next/link";
import React from "react";
import ProductsTable from "./_components/productsTable";

export default async function AdminProductsPage(){
  const products = await db.product.findMany({
    select:{
      id: true,
      name: true,
      priceInCents: true,
      isAvailableForPurchase: true,
      _count: { select: {orders: true}},
    },
    orderBy: {name: "asc"}
  })
  return <>
    <div className="flex flex-row justify-between ">
      <PageHeader>Products</PageHeader>
      <Button sx={{
        backgroundColor: cyan[700],
        color: "white",
        "&:hover": {
          backgroundColor: cyan[500],
        },
        paddingX: 4,
        paddingY: 1.5,
        borderRadius: "12px",
      }}>
        <Link href="/admin/products/new">Add Product</Link>
      </Button>
    </div>
    <ProductsTable products = {products}/>
  </>
}
