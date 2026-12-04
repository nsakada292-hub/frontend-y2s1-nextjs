"use client"

// import React from 'react'
import useSWR from 'swr'
import CategoryProductComponent, { CategoryInf } from './CategoryProductComponent';

const fetcher = (arg: string) => fetch(arg)
.then((data) => data.json())
.then(data => data)
.catch(error => error);

export default function CategoryProductListComponent() {
    const { data, error, isLoading } = useSWR(`/api/categories`, fetcher)

    if (error) return <div>failed to load</div>
    if (isLoading) return <div>loading...</div>

  return (
    <section className='container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4'>
        {
            data.map(({slug, name, url}: CategoryInf) => (
                <CategoryProductComponent key={slug} slug={slug} name={name} url={url}/>
            ))
        }
    </section>
  )
}
