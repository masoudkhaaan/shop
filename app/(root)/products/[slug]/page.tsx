import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/actions/product.actions";
import { LoaderCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          <LoaderCircle className="w-12 h-12 animate-spin" />
        </div>
      }>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <section>
        <div className="grid grid-cols-5">
          <div className="col-span-2">
            <Image
              src={product.image}
              alt={product.name}
              className="min-h-[300px] object-cover object-center"
              width={1000}
              height={1000}
            />
          </div>
          <div className="col-span-2 p-5">
            <div className="flex flex-col gap-6">
              <p>
                {product.brand} - {product.category}
              </p>
              <h1 className="text-2xl font-bold">{product.name}</h1>
              <div>
                <p>{product.price} تومان </p>
              </div>
            </div>
            <div className="mt-10">
              <p className="font-semibold">توضیحات</p>
              <p>{product.description}</p>
            </div>
          </div>
          <div>
            <Card>
              <CardContent className="p-4">
                <div className="mb-2 flex justify-between ">
                  <div>قیمت</div>
                  <div>{product.price} تومان</div>
                </div>

                <div className="mb-2 flex justify-between">
                  <div>وضعیت</div>
                  {product.stock > 0 ? (
                    <Badge variant={"outline"} className="text-green-500">
                      موجود
                    </Badge>
                  ) : (
                    <Badge variant={"destructive"} className="text-red-500">
                      ناموجود
                    </Badge>
                  )}
                </div>
                <div>
                  {product.stock > 0 && (
                    <div className="flex items-center">
                      <Button className="w-full" variant={"default"}>
                        افزودن به سبد خرید
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
