import { randomBytes, scryptSync } from "node:crypto";

const password = randomBytes(24).toString("base64url");
const salt = randomBytes(32);
const hash = scryptSync(password, salt, 64).toString("hex");

console.log("Guarde a palavra-passe abaixo num gestor de palavras-passe. Não a partilhe nem a inclua no Git.");
console.log(`Palavra-passe do painel: ${password}`);
console.log(`TESTIMONIAL_ADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash}`);
console.log(`TESTIMONIAL_SESSION_SECRET=${randomBytes(48).toString("base64url")}`);
