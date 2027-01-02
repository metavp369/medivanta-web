/* Builds the site and runs it three times against a stand-in mail server and alert service: working, mail server down,
   and not set up. Nothing leaves this machine. */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, openSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { SMTPServer } from "smtp-server";

const tmp = "tests/.tmp";
mkdirSync(tmp, { recursive: true });
execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", "/CN=localhost",
  "-addext", "subjectAltName=DNS:localhost", "-keyout", `${tmp}/key.pem`, "-out", `${tmp}/cert.pem`], { stdio: "ignore" });

const mails = [];
new SMTPServer({
  key: readFileSync(`${tmp}/key.pem`), cert: readFileSync(`${tmp}/cert.pem`),
  onAuth: ({ username, password }, _, done) =>
    username === "website@example.com" && password === "test" ? done(null, { user: username }) : done(new Error("bad login")),
  onData: async (stream, _, done) => {
    let raw = "";
    for await (const chunk of stream) raw += chunk;
    mails.push(raw);
    done();
  },
}).listen(3125);

const alerts = [];
createServer(async (req, res) => {
  if (req.method === "POST") {
    let body = "";
    for await (const chunk of req) body += chunk;
    alerts.push({ title: req.headers.title, body });
  }
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ mails, alerts }));
}).listen(3190);

const next = "node_modules/next/dist/bin/next";
const closed = { ...process.env, SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "", ENQUIRY_TO: "", ALERT_URL: "" };
const open = {
  ...closed, NODE_EXTRA_CA_CERTS: `${tmp}/cert.pem`, ALERT_URL: "http://localhost:3190/alert",
  SMTP_HOST: "localhost", SMTP_PORT: "3125", SMTP_USER: "website@example.com", SMTP_PASS: "test",
  ENQUIRY_TO: "enquiries@example.com", COORDINATOR: "Test Coordinator", COORDINATOR_HINDI: "Hindi Coordinator",
  COORDINATOR_BACKUP: "Test Backup",
};
execFileSync(process.execPath, [next, "build"], { env: open, stdio: "inherit" });

const start = (port, env, log) => {
  const out = log ? openSync(log, "w") : "inherit";
  return spawn(process.execPath, [next, "start", "-p", String(port)], { env, stdio: ["ignore", out, out] });
};
const sites = [
  start(3101, { ...open, SMTP_PORT: "1" }, `${tmp}/mail-down.log`),
  start(3102, closed),
  start(3100, open),
];
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => { sites.forEach((site) => site.kill()); process.exit(); });
