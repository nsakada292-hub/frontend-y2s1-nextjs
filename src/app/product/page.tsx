

import  ProductCardListComponent  from '@/components/products/ProductCardListComponent'
// OLD CODE (commented, not deleted)
// import ProductCategoryCardListComponent from '@/components/products/ProductCategoryCardListComponent';
import React from 'react'
import { Suspense } from "react";


// ------------------------------------------------------------------------------------------------------
// logic ot getAllProduct to fetch data from server
const getAllProduct = () => fetch(`${process.env.DUMMY_API_URL}/product`)
                            .then(data => data.json())
                            .then(products => products.products)
                            .catch(error => error)


// const getAllProductCategory = () => fetch(`${process.env.DUMMY_API_URL}/product/category`)
//                             .then(data => data.json())
//                             .then(categories => categories)
//                             .catch(error => error)
// ------------------------------------------------------------------------------------------------------


export default function ModalProductById() {

  const productList = getAllProduct();

  // const categoryList = getAllProductCategory();

  return (
    <main>
    {/* // <div>Hello, This is Product Page!</div> */}
      <section>
          <Suspense fallback = {<h1>Loading...</h1>}>
            <ProductCardListComponent product={productList}/>
            {/* <ProductCategoryCardListComponent products={categoryList}/> */}
          </Suspense>
      </section>
    </main>
  )
}
