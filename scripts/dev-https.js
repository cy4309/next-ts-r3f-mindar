const fs = require("fs");
const https = require("https");
const os = require("os");
const path = require("path");
const next = require("next");

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3000);
const certDir = path.join(process.cwd(), "cert");

const pfxPath = process.env.HTTPS_PFX || path.join(certDir, "server.pfx");
const pfxPassphrase = process.env.HTTPS_PFX_PASSPHRASE || "devhttps";
const keyPath = process.env.HTTPS_KEY || path.join(certDir, "server.key");
const certPath = process.env.HTTPS_CERT || path.join(certDir, "server.crt");

const hasPfx = fs.existsSync(pfxPath);
const hasKeyCert = fs.existsSync(keyPath) && fs.existsSync(certPath);

if (!hasPfx && !hasKeyCert) {
  console.error("HTTPS 憑證不存在，請確認以下檔案：");
  console.error(`- pfx:  ${pfxPath}`);
  console.error(`- key:  ${keyPath}`);
  console.error(`- cert: ${certPath}`);
  process.exit(1);
}

const app = next({ dev: true, hostname: host, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const options = hasPfx
    ? {
        pfx: fs.readFileSync(pfxPath),
        passphrase: pfxPassphrase,
      }
    : {
        key: fs.readFileSync(keyPath),
        cert: fs.readFileSync(certPath),
      };

  const localIp =
    Object.values(os.networkInterfaces())
      .flat()
      .find(
        (ni) =>
          ni &&
          ni.family === "IPv4" &&
          !ni.internal &&
          !ni.address.startsWith("169.254."),
      )?.address || "localhost";

  const server = https.createServer(options, (req, res) => handle(req, res));

  server.on("error", (error) => {
    console.error("> HTTPS 啟動失敗:", error.message);
    process.exit(1);
  });

  server.listen(port, host, () => {
    console.log(`> HTTPS Ready on https://localhost:${port}`);
    console.log(`> HTTPS LAN URL: https://${localIp}:${port}`);
    console.log(`> Using cert: ${hasPfx ? pfxPath : certPath}`);
  });
});
