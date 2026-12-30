// Order emails over SMTP (works with Gmail app passwords, Zoho, Brevo, Mailgun, etc.).
// If SMTP isn't configured, emails are skipped with a log line and the order still goes through.
import nodemailer from "nodemailer";
import { storeSettings } from "./store.js";

let transport;
function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  if (!transport) {
    const port = Number(process.env.SMTP_PORT) || 587;
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
  }
  return transport;
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const rand = (n) => `R ${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const orderNo = (order) => order._id.toString().slice(-6).toUpperCase();
const clientUrl = () => (process.env.CLIENT_URL || "").split(",")[0].trim().replace(/\/$/, "");

function orderTable(order) {
  const rows = order.items
    .map(
      (i) =>
        `<tr><td style="padding:4px 8px">${i.quantity} × ${esc(i.name)}${
          i.size || i.color ? ` <span style="color:#666">(${esc([i.size, i.color].filter(Boolean).join(", "))})</span>` : ""
        }</td><td style="padding:4px 8px;text-align:right">${rand(i.price * i.quantity)}</td></tr>`
    )
    .join("");
  const line = (label, value, bold) =>
    `<tr><td style="padding:4px 8px${bold ? ";font-weight:bold" : ""}">${label}</td><td style="padding:4px 8px;text-align:right${bold ? ";font-weight:bold" : ""}">${value}</td></tr>`;
  return `<table style="border-collapse:collapse;min-width:320px">${rows}
    ${order.subtotal !== undefined ? line("Subtotal", rand(order.subtotal)) : ""}
    ${order.shippingFee !== undefined ? line("Delivery", order.shippingFee ? rand(order.shippingFee) : "Free") : ""}
    ${line("Total", rand(order.total), true)}
    ${order.vat ? `<tr><td colspan="2" style="padding:4px 8px;color:#666;font-size:12px">Includes VAT of ${rand(order.vat)}</td></tr>` : ""}
  </table>`;
}

function addressBlock(a) {
  return [a.fullName, a.phone, a.line1, a.line2, `${a.city} ${a.postalCode}`, a.country]
    .filter(Boolean)
    .map(esc)
    .join("<br>");
}

async function send({ to, subject, html }) {
  const t = getTransport();
  if (!t || !to) {
    console.log(`[mail] skipped "${subject}" (${!t ? "SMTP not configured" : "no recipient"})`);
    return false;
  }
  try {
    await t.sendMail({ from: process.env.MAIL_FROM || process.env.SMTP_USER, to, subject, html });
    return true;
  } catch (err) {
    // Never fail the request because an email couldn't be sent.
    console.error(`[mail] failed "${subject}":`, err.message);
    return false;
  }
}

const wrap = (body) =>
  `<div style="font-family:Arial,sans-serif;font-size:14px;color:#171717;line-height:1.5">${body}
   <p style="color:#666;font-size:12px;margin-top:24px">${esc(storeSettings().storeName)}</p></div>`;

/** Sends the customer confirmation and the store notification for a new order. */
export async function sendOrderPlaced(order, user) {
  const no = orderNo(order);
  const link = clientUrl() ? `<p><a href="${clientUrl()}/orders">View your orders</a></p>` : "";
  await Promise.all([
    send({
      to: user.email,
      subject: `Order #${no} received – ${storeSettings().storeName}`,
      html: wrap(`<h2>Thank you, ${esc(user.name)}!</h2>
        <p>We've received your order <b>#${no}</b>. We'll be in touch about payment and delivery.</p>
        ${orderTable(order)}
        <h3>Delivery address</h3><p>${addressBlock(order.shippingAddress)}</p>${link}`),
    }),
    send({
      to: process.env.STORE_EMAIL,
      subject: `New order #${no} – ${rand(order.total)}`,
      html: wrap(`<h2>New order #${no}</h2>
        <p>From ${esc(user.name)} (${esc(user.email)})</p>
        ${orderTable(order)}
        <h3>Deliver to</h3><p>${addressBlock(order.shippingAddress)}</p>
        ${clientUrl() ? `<p><a href="${clientUrl()}/admin">Open admin</a></p>` : ""}`),
    }),
  ]);
}

const STATUS_TEXT = {
  paid: "Payment received. We're preparing your order.",
  shipped: "Your order is on its way.",
  delivered: "Your order has been delivered. Enjoy!",
  cancelled: "Your order has been cancelled. If you didn't expect this, please contact us.",
  pending: "Your order is pending.",
};

export async function sendStatusChanged(order, user) {
  if (!user?.email) return;
  const no = orderNo(order);
  await send({
    to: user.email,
    subject: `Order #${no} ${order.status} – ${storeSettings().storeName}`,
    html: wrap(`<h2>Order #${no}: ${esc(order.status)}</h2><p>${STATUS_TEXT[order.status] ?? ""}</p>${orderTable(order)}`),
  });
}
