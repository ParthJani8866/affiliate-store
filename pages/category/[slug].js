import { categories } from "../../data/categories";
import { subcategories } from "../../data/subcategories";
import { products } from "../../data/products";
import { brands } from "../../data/brands"; // don’t forget brands
import { slugify } from "../../utils/slugify";

export default function CategoryPage({ category, productsList }) {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>{category.name}</h1>
      <ul>
        {productsList.map((p) => (
          <li key={p.id}>{p.name} - ₹{p.price}</li>
        ))}
      </ul>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = categories.map((c) => ({
    params: { slug: slugify(c.name) },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const category = categories.find((c) => slugify(c.name) === params.slug);
  const productsList = products.filter((p) => p.categoryId === category.id);

  return { props: { category, productsList } };
}