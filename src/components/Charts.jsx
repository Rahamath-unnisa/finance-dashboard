import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

function Charts({ transactions }) {

    const dateMap = {};

    transactions.forEach((t) => {
        dateMap[t.date] = (dateMap[t.date] || 0) + t.amount;
    });

    const lineData = Object.keys(dateMap).map((date) => ({
        date,
        amount: dateMap[date],
    }));


    //  Pie chart data (only expenses)
    const categoryMap = {};

    transactions.forEach((t) => {
        if (t.type === "expense") {
            categoryMap[t.category] =
                (categoryMap[t.category] || 0) + t.amount;
        }
    });

    const pieData = Object.keys(categoryMap).map((key) => ({
        name: key,
        value: categoryMap[key],
    }));

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

            {/* Line Chart */}
            <div className="bg-white p-4 rounded-2xl shadow">
                <h2 className="font-bold mb-4">Spending Trend</h2>

                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={lineData}>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="amount" stroke="#8884d8" />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-4 rounded-2xl shadow">
                <h2 className="font-bold mb-4">Category Breakdown</h2>

                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            dataKey="value"
                            nameKey="name"
                            outerRadius={80}
                        >
                            {pieData.map((entry, index) => (
                                <Cell
                                    key={index}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

export default Charts;
