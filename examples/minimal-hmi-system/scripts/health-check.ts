const url = process.env.APP_HEALTH_URL ?? "http://localhost:3100/health";

try {
  const response = await fetch(url);
  const body = await response.json();
  if (!response.ok || body.ok !== true) {
    console.error("health check failed", body);
    process.exit(1);
  }
  console.log("health ok", body);
} catch (error) {
  console.error("health check failed", error);
  process.exit(1);
}

