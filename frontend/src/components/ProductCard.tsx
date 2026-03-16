import { motion } from "framer-motion";

export const ProductCard = ({ name, price, details }: { name: string; price: string; details: string }) => (
  <motion.article
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2 }}
    className="card p-5"
  >
    <h3 className="text-lg font-medium">{name}</h3>
    <p className="mt-1 text-sm text-zinc-500">{details}</p>
    <p className="mt-4 text-base font-semibold">{price}</p>
  </motion.article>
);
