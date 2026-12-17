const config = require("config");
const express = require("express");
const cors = require("cors");

const app = express();
const port = config.get("PORT") || 3000;

console.log(config.get("AppName"));

const frontendUrl = config.get("frontendUrl");

// CORS middleware
app.use(cors(frontendUrl));

// Body parser middleware
app.use(express.json());

// Import route files
const error = require("./middleware/error");
const categories = require("./routes/categories");
const promise = require("./routes/promise");
const user = require("./routes/user");
const profile = require("./routes/profile");
const auth = require("./routes/auth");
const reset = require("./routes/reset")

const {
  reconcileMissedOccurrences,
} = require("./helper/promiseLifecycle");

// Routes middleware
app.use("/categories", categories);
app.use("/promise", promise);
app.use("/user", user);
app.use("/profile", profile);
app.use("/auth", auth);
app.use("/reset", reset);

// Error middleware (keep this after your routes)
app.use(error);

// Start server
app.listen(port, () => {
  console.log(`Basic app listening on port ${port}!`);
});

// Run reconciliation when server starts
reconcileMissedOccurrences().catch((error) => {
  console.error(
    "Initial promise occurrence reconciliation failed:",
    error
  );
});

// Run reconciliation every 60 seconds
const reconciliationTimer = setInterval(() => {
  reconcileMissedOccurrences().catch((error) => {
    console.error(
      "Scheduled promise occurrence reconciliation failed:",
      error
    );
  });
}, 60_000);

if (typeof reconciliationTimer.unref === "function") {
  reconciliationTimer.unref();
}