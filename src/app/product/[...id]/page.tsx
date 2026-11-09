import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
// category card list, rendered under the product detail
import ProductCategoryCardListComponent from "@/components/products/ProductCategoryCardListComponent";
import { Suspense } from "react";


export default async function ProductDetailPage(
{
  params
}:{
  params: Promise<{id: string}>
}){

  const {id} = await params;

  // single product
  const getSingleProduct = fetch(`${process.env.DUMMY_API_URL}/products/${id}`)
                            .then(data => data.json())

  // products of the same category -> the category cards
  const getCategoryProducts = getSingleProduct
                            .then(product => fetch(`${process.env.DUMMY_API_URL}/products/category/${product.category}`))
                            .then(data => data.json())
                            .then(products => products.products)

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ProductDetailComponent product={getSingleProduct}/>
      <ProductCategoryCardListComponent products={getCategoryProducts}/>
    </Suspense>
  )
}
