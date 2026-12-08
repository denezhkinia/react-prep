import { memo } from "react";
import { FavoriteButton } from "@/features/favorite-product";
import { applyDiscount } from "@/shared/lib/format-price";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import type { Product } from "../model/schema";

type ProductCardProps = {
  product: Product;
};

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const finalPrice = applyDiscount(product.price, product.discountPercentage);

  return (
    <Card className="gap-3 py-4">
      {/* eslint-disable-next-line @next/next/no-img-element -- внешние картинки DummyJSON */}
      <img
        src={product.thumbnail}
        alt={product.title}
        className="mx-auto h-36 w-36 object-contain"
        loading="lazy"
      />
      <CardHeader className="px-4">
        <CardTitle className="line-clamp-1 text-base">{product.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-2 px-4">
        <span className="text-lg font-semibold">{finalPrice} $</span>
        <span className="text-sm text-muted-foreground line-through">{product.price} $</span>
        <Badge variant="secondary" className="ml-auto">
          ★ {product.rating}
        </Badge>
      </CardContent>
      <CardFooter className="justify-between px-4">
        <span className={"text-sm text-muted-foreground " + (product.stock < 10 ? "text-destructive font-medium" : "")}>
          В наличии: {product.stock}
        </span>
        <FavoriteButton productId={product.id} />
      </CardFooter>
    </Card>
  );
});
