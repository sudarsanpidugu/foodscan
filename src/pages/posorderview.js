import React from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import PosOrderView from "@/components/posorderview";

export default function PosOrderViewPage() {
  return (
    <>
      <Header />
      <Sidebar />
      <PosOrderView />
    </>
  );
}