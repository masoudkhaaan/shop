import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Product } from "@/types";

import Image from "next/image";
import Link from "next/link";

function ProductCard({ product }: { product: Product }) {
  return (
    <>
      <Card className="w-full max-w-sm">
        <CardHeader className="p-0 items-center">
          <Link href={`/products/${product.slug}`}>
            <Image
              className="w-full h-[300px] object-contain"
              src={product.image}
              alt={product.name}
              height={300}
              width={300}
              preload
            />
          </Link>
        </CardHeader>
        <CardContent className="p-4 group-4:">
          <div className="text-xs">{product.brand}</div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-bold text-lg">{product.name}</h3>
          </Link>
          {product.stock > 0 ? (
                    <div className="text-sm text-gray-500">
            {product.price.toLocaleString("fa-IR")} تومان
          </div>
          ):(
            <div className="text-sm text-red-500">
            ناموجود
          </div>
          )}
  
        </CardContent>
      </Card>
    </>
  );
}

export default ProductCard;
