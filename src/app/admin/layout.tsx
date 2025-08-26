import { ReactNode } from "react";
import ResponsiveAppBar from "./_ components/nav";

export default function AdminLayout({children}: Readonly< {children: ReactNode}>){
  return(
    <>
      <ResponsiveAppBar />
      <div className="p-20 ">
        {children}
      </div>
    </>
  );
}