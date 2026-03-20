"use client";

import { useParams } from "next/navigation";
import { payments } from "../page";
import { useState } from "react";

export default function PaymentPage() {
  const params = useParams();

  const payment = payments.find((p) => p.id === params.id);

  if (!payment) return <p>Data not found</p>;

  return (
    <div className="p-6 space-y-2 bg-green-300">
      <p className="text-xl font-bold">Payment Details</p>
      <p>Amount: ${payment.amount}</p>
      <p>From: {payment.from}</p>
      <p>To: {payment.to}</p>
      <p>Status: {payment.status}</p>
   
    </div>
  );
}
