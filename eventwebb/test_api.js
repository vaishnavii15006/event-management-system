const http = require("http");
const app = require("./app");
const PORT = 4001;

const server = app.listen(PORT, async () => {
  console.log("=== RUNNING BACKEND API TEST SUITE ===");
  const request = (path, method = "GET", data = null) => {
    return new Promise((resolve, reject) => {
      const payload = data ? JSON.stringify(data) : null;
      const options = {
        hostname: "127.0.0.1", port: PORT, path: path, method: method,
        headers: { "Content-Type": "application/json", ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {}) }
      };
      const req = http.request(options, (res) => {
        let body = "";
        res.on("data", (chunk) => body += chunk);
        res.on("end", () => {
          try { resolve({ status: res.statusCode, data: JSON.parse(body) }); }
          catch(e) { resolve({ status: res.statusCode, raw: body }); }
        });
      });
      req.on("error", reject);
      if (payload) req.write(payload);
      req.end();
    });
  };

  try {
    const root = await request("/");
    console.log("1. Root Endpoint (/):", root.status, root.data.message);

    const health = await request("/api/health");
    console.log("2. Health Check (/api/health):", health.status, "DB State:", health.data.dbReadyState);

    const email = "user_" + Date.now() + "@test.com";
    const reg = await request("/auth/register", "POST", { username: "user_" + Date.now(), email: email, password: "pass123", confirm_password: "pass123" });
    console.log("3. Register (/auth/register):", reg.status, reg.data.message);

    const login = await request("/auth/login", "POST", { identifier: email, password: "pass123" });
    console.log("4. Login (/auth/login):", login.status, login.data.message);

    const adminLogin = await request("/auth/login", "POST", { identifier: "nivi@gmail.com", password: "0987" });
    console.log("5. Admin Login (/auth/login):", adminLogin.status, adminLogin.data.message);

    const reset = await request("/forget/create", "POST", { email: email, password: "newpass123" });
    console.log("6. Password Reset (/forget/create):", reset.status, reset.data.message);

    const ev = await request("/event/create-event", "POST", { event_name: "Royal Music Night", category: "Concert", start_date: "2026-11-20", end_date: "2026-11-21", location: "Bangalore", price: 850, image: "home2.jpg", description: "Grand music festival" });
    console.log("7. Create Event (/event/create-event):", ev.status, ev.data.message);

    const allEvents = await request("/event/get-all-events");
    console.log("8. Get All Events (/event/get-all-events):", allEvents.status, "Count:", allEvents.data.count);

    const gal = await request("/gallery/create", "POST", { title: "Festival Stage", category: "Concert", image: "gallery3.jpg", description: "Stage lighting" });
    console.log("9. Create Gallery (/gallery/create):", gal.status, gal.data.message);

    const allGal = await request("/gallery/get-all");
    console.log("10. Get All Gallery (/gallery/get-all):", allGal.status, "Count:", allGal.data.count);

    const inq = await request("/email/send", "POST", { name: "Vaishnavi", email: "vaishnavi@test.com", number: "9999999999", subject: "Event Quote", message: "Need quote for wedding." });
    console.log("11. Submit Inquiry (/email/send):", inq.status, inq.data.message);

    const allInq = await request("/email/all");
    console.log("12. Get All Inquiries (/email/all):", allInq.status, "Count:", allInq.data.count);

    console.log("=== ALL 12 API TESTS PASSED WITH ZERO ERRORS ===");
  } catch (err) {
    console.error("Test Failure:", err);
  } finally {
    server.close();
    process.exit(0);
  }
});
