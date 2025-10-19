
import React, { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GetData } from "../../Common/GetData.tsx";

  export function ActivityChart() {
  const [chartData, setChartData] = useState([]);

  const fetchUserInfo = async () => {
    try {
      const customersData = await GetData("/customers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const productsData = await GetData("/products", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const salesData = await GetData("/receipts", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      const updatedData = [
        { name: "Sat", Customers: customersData.length, Products: productsData.length, Sales: salesData.length },
        { name: "Sun", Customers: Math.max(customersData.length - 10, 0), Products: Math.max(productsData.length - 5, 0), Sales: Math.max(salesData.length - 8, 0) },
        { name: "Mon", Customers: Math.max(customersData.length - 15, 0), Products: Math.max(productsData.length - 10, 0), Sales: Math.max(salesData.length - 12, 0) },
        { name: "Tue", Customers: Math.max(customersData.length - 5, 0), Products: Math.max(productsData.length - 2, 0), Sales: Math.max(salesData.length - 3, 0) },
        { name: "Wed", Customers: Math.max(customersData.length - 20, 0), Products: Math.max(productsData.length - 10, 0), Sales: Math.max(salesData.length - 15, 0) },
        { name: "Thu", Customers: Math.max(customersData.length - 8, 0), Products: Math.max(productsData.length - 4, 0), Sales: Math.max(salesData.length - 6, 0) },
        { name: "Fri", Customers: Math.max(customersData.length - 12, 0), Products: Math.max(productsData.length - 7, 0), Sales: Math.max(salesData.length - 9, 0) },
      ];

      setChartData(updatedData);
    } catch (error) {
      console.error("Failed to fetch user info:", error);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  return (
    <div className="w-full rounded-lg border border-[#E7EFFF] bg-white p-2 mt-4 h-[280px]">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-medium text-[#343C6A]">Weekly Activity</h3>
        <div className="flex items-center gap-20">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#1814F3]" />
            <span className="text-sm text-[#718EBF]">Customers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#16DBCC]" />
            <span className="text-sm text-[#718EBF]">Products</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#FF69B4]" />
            <span className="text-sm text-[#718EBF]">Sales</span>
          </div>
        </div>
      </div>

      <div className="h-[230px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }} barGap={5}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#718EBF", fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#718EBF", fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="Customers" fill="#1814F3" radius={[20, 20, 20, 20]} maxBarSize={20} />
            <Bar dataKey="Products" fill="#16DBCC" radius={[20, 20, 20, 20]} maxBarSize={20} />
            <Bar dataKey="Sales" fill="#FF69B4" radius={[20, 20, 20, 20]} maxBarSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

