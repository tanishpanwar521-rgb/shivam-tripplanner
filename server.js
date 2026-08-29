
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8080;
const DB_FILE = path.join(__dirname, "database.json");

// Initialize simple JSON database
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

const MIME_TYPES = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".mp4": "video/mp4",
    ".json": "application/json"
};

const server = http.createServer((req, res) => {
    // API: Handle Contact Form Submission
    if (req.method === "POST" && req.url === "/api/contact") {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const submission = {
                    id: Date.now(),
                    date: new Date().toISOString(),
                    name: data.name || "Unknown",
                    email: data.email || "Unknown",
                    phone: data.phone || "Unknown",
                    message: data.message || "",
                    type: data.type || "General Inquiry"
                };

                // Read existing data
                const dbData = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
                dbData.push(submission);
                
                // Save to file
                fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2));

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ success: true, message: "Submission saved successfully!" }));
            } catch (err) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ success: false, error: "Invalid data" }));
            }
        });
        return;
    }

    // API: Get all submissions for Admin Panel
    if (req.method === "GET" && req.url === "/api/admin/submissions") {
        try {
            const dbData = fs.readFileSync(DB_FILE, "utf8");
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(dbData);
        } catch (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Could not read database" }));
        }
        return;
    }

    // Serve Static Files
    let filePath = path.join(__dirname, req.url === "/" ? "index.html" : decodeURI(req.url.split("?")[0]));
    const extname = path.extname(filePath);
    let contentType = MIME_TYPES[extname] || "application/octet-stream";

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === "ENOENT") {
                res.writeHead(404, { "Content-Type": "text/html" });
                res.end("<h1>404 Not Found</h1>", "utf-8");
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`, "utf-8");
            }
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content, "utf-8");
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});

