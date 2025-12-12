import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modPath = `${__dirname}/src/services/shippingService.js`;
import(modPath)
  .then((m) => {
    const single = m.calculateInternationalShipping("United States", 950);
    const double = m.calculateInternationalShipping("United States", 1900);
    console.log("US 0.95kg ->", single);
    console.log("US 1.9kg  ->", double);
  })
  .catch((err) => {
    console.error("Import error:", err);
    process.exit(1);
  });
