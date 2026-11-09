
// import Navigation from "@/components/navigation/Navigation";

import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import ProductCardListComponent from "@/components/products/ProductCardListComponent";
import { Suspense } from "react";

// ------------------------------------------------------------------------------------------------------
// logic ot getAllProduct to fetch data from server
// const getAllProduct = () => fetch(`${process.env.PUBLC_DUMMY_API_URL}/products`)
//                             .then(data => data.json())
//                             .then(products => products)
//                             .catch(error => error)
// ------------------------------------------------------------------------------------------------------


export default function Home() {

  // const productList = getAllProduct();


  return (
    <section>
      {/* <Suspense fallback = {<h1>Loading...</h1>}>
        <ProductCardListComponent product={productList}/>
      </Suspense> */}
      <h1>hello this is home page</h1>
    </section>
  );
}
