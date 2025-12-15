import React, { useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const GraphChart = ({ bookings }) => {
    // ✅ Monthly earnings chart data
    const monthlyData = useMemo(() => {
        const monthNames = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];
        const counts = {};
        bookings.forEach((b) => {
            if (!b.createdAt || !b.tickets) return;
            const date = new Date(b.createdAt);
            const month = monthNames[date.getMonth()];
            const totalAmt = b.tickets.reduce(
                (sub, t) =>
                    sub + (Number(t.amount) || 0) * (Number(t.quantity) || 0),
                0
            );
            counts[month] = (counts[month] || 0) + totalAmt;
        });
        return monthNames.map((m) => ({
            month: m,
            value: counts[m] || 0,
        }));
    }, [bookings]);

    return (
        <div className="bg-white rounded-xl shadow-md p-6 w-full">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
                📈 Earning Statistics
            </h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip formatter={(val) => `₹ ${val.toLocaleString()}`} />
                    <Bar dataKey="value" fill="#43a047" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GraphChart;
