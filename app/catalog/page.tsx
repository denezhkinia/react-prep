import Link from "next/link";
import { ProductCatalog } from "@/widgets/product-catalog";

export default function CatalogPage() {
  return (
    <main className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-semibold">Каталог</h1>
        <Link href="/" className="text-sm text-muted-foreground hover:underline">
          ← к задачам
        </Link>
      </div>
      <ProductCatalog />
    </main>
  );
}
