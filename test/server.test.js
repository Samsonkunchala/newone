const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

test("root route returns the application message", async () => {
    const server = app.listen(0);

    try {
        const port = server.address().port;
        const response = await fetch(`http://127.0.0.1:${port}/`);

        assert.equal(response.status, 200);
        assert.equal(await response.text(), "Payroll Application Running Successfully!");
    } finally {
        server.close();
    }
});

test("health route reports the application status", async () => {
    const server = app.listen(0);

    try {
        const port = server.address().port;
        const response = await fetch(`http://127.0.0.1:${port}/health`);

        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), {
            status: "UP",
            application: "payroll-app"
        });
    } finally {
        server.close();
    }
});
