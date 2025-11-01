import { Button } from 'primereact/button';
import React, { useEffect, useState } from 'react'
import { componentWillUnmountStyles, renderStyles } from '../shared/utilities/console-log';

export default function Hooks() {
    const [count, setCount] = useState(0);
    const [products, setProducts] = useState([]);
    console.log('%c rendered Hooks', renderStyles);
    useEffect(() => {
        console.log('%c Use Effect Hook', renderStyles);
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => {
                console.log(data.products.length);
            })
    }, [count])
    useEffect(() => {
        console.log('%c Use Effect Hook once', renderStyles);
        const abortController = new AbortController();
        const signal = abortController.signal;
        
   (async () => {
            try {
                const res = await fetch('https://dummyjson.com/products', { signal: signal });
                const data = await res.json();
                setProducts(data.products);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        })();


        return () => {
            abortController.abort();
        };
    }, [])
    useEffect(() => {
        return () => {
            console.log('%c cleanup', componentWillUnmountStyles);
        }
    }, [])
    return (
        <div>
            <h1>Use Effect Hook</h1>
            <p>Count: {count}</p>
            <Button icon="pi pi-plus" label="Increment" onClick={() => setCount(prev => prev + 1)} className="p-button-primary" />

            {products.length ?(products.map((product: any) => (
                <div key={product.id} className="card border-2  margin-2
                space-y-2 !mt-10
                border-gray-300 rounded-md">
                    <h3 className="text-lg font-bold">{product.title}</h3>
                    <p className="text-sm text-gray-500">{product.description}</p>
                    <p className="text-sm text-gray-500">{product.price}</p>
                </div>
            ))
        ):(<p className="text-sm text-gray-500">Loading...</p>)}
        </div>
    )
}
