import ProductList from "@/components/shared/product/ProductList";
import data from "../data/products";

export default function Home() {

   return(
    <>
   <ProductList data={data.products} title="محصولات"  limit={3}/>
    </>
   )

}
