'use client'
import { IconButton, Menu, MenuItem, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material"
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import React, { useState, useTransition } from "react";
import Link from "next/link";
import db from "@/app/db/db";
import { deleteProduct, toggleProductAvailabilty } from "../../actions/product";
import { useRouter } from "next/navigation";

type Product = {
  id: string; // or number depending on your Prisma schema
  name: string;
  priceInCents: number;
  isAvailableForPurchase: boolean;
  _count: {
    orders: number;
  };
};
interface ProductsTableProps {
  products: Product[];
}
export default function ProductsTable({products}:ProductsTableProps){
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  if((products).length === 0){
    return <p>
      No products found
    </p>
  }
  return <>
    <Table>
    <TableHead>
      <TableRow>
        <TableCell >
          <span className="sr-only">
            Available for purchase
          </span>
        </TableCell>
        <TableCell><b>Name</b></TableCell>
        <TableCell><b>Price</b></TableCell>
        <TableCell><b>Orders</b></TableCell>
        <TableCell >
          <span className="sr-only">
            Actions
          </span>
        </TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {products.map(product => (
        <ProductRow key={product.id} product={product}/>
      ))}
    </TableBody>
  </Table>
    </>
}
function ProductRow({product}:{product: Product}){
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget); // anchor menu to the clicked button
  };

  const handleClose = () => {
    setAnchorEl(null); // close this row’s menu only
  };
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  return (
    <TableRow key={product.id}>
          <TableCell>
            {product.isAvailableForPurchase? 
            (
              <>
                <CheckCircleIcon/>
                <span className="sr-only">Available</span>
              </>
            ) : (
              <>
                <span className="sr-only">Unavailable</span>
                <CancelIcon sx={{color: "red"}}/>
              </>
            )}
          </TableCell>
          <TableCell>
            {product.name}
          </TableCell>
          <TableCell>
            {product.priceInCents}
          </TableCell>
          <TableCell>
            {product._count.orders}
          </TableCell>
          <TableCell>
            <IconButton onClick={handleClick}>
              <MoreVertIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
            >
              <MenuItem >
                <a download href={`admin/products/${product.id}/download`}>Download</a>
              </MenuItem>
              <MenuItem >
                <Link href={`admin/products/${product.id}/edit`}>Edit</Link>
              </MenuItem>
              <MenuItem onClick={() => {
                startTransition(async ()=> {
                  toggleProductAvailabilty(product.id, !product.isAvailableForPurchase);
                  router.refresh()
                })
              }}
              disabled = {isPending}
              >
                {product.isAvailableForPurchase? "Deactivate" : "Activate"}
              </MenuItem>
              <MenuItem onClick={()=> {
                startTransition(async ()=> {
                  deleteProduct(product.id);
                  router.refresh()
                })
              }}
              disabled={product._count.orders > 0} sx={{color: "red"}}
              >
                Delete
              </MenuItem>
            </Menu>
          </TableCell>
        </TableRow>
  );
}