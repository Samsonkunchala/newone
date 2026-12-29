const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Payroll Application Running Successfully!");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        application: "payroll-app"
    });
});

app.get("/employees", (req, res) => {
    res.json([
        {
            id: 101,
            name: "Samson",
            department: "DevOps",
            salary: 50000
        },
        {
            id: 102,
            name: "Rahul",
            department: "HR",
            salary: 40000
        }
    ]);
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Payroll application running on port ${PORT}`);
    });
}

module.exports = app;
