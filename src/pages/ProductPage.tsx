import React, { Component } from "react"
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Paginator } from "primereact/paginator";
import { componentDidMountStyles, componentDidUpdateStyles, componentWillUnmountStyles, contsructorStyles, renderStyles } from "../shared/utilities/console-log";

interface IProps {
}
interface IState {
    count: number;
    products: any[];
    filteredProducts: any[];
    searchTerm: string;
    selectedCategory: string | null;
    categories: string[];
    currentPage: number;
    first: number;
    rows: number;
}
class ProductPage extends Component<IProps, IState> {
    constructor(props: IProps) {
        super(props);
        this.state = {
            count: 0,
            products: [],
            filteredProducts: [],
            searchTerm: '',
            selectedCategory: null,
            categories: [],
            currentPage: 0,
            first: 0,
            rows: 12
        }
        console.log('%cProductPage constructor', contsructorStyles);
    }
    componentDidMount() {
        console.log('%cProductPage componentDidMount', componentDidMountStyles);
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => {
                const products = data.products;
                const categories = Array.from(new Set(products.map((p: any) => p.category))).sort() as string[];
                this.setState(
                    { 
                        products: products,
                        filteredProducts: products,
                        categories: categories
                    },
                    () => {
                        console.log(this.state.products);
                        console.log(this.state.products.length);
                    }
                );
            });
    }
    componentDidUpdate() {
        console.log('%cProductPage componentDidUpdate', componentDidUpdateStyles);
    }
    componentWillUnmount() {
        console.log('%cProductPage componentWillUnmount', componentWillUnmountStyles);
    }

    handleFilter = () => {
        let filtered = [...this.state.products];

        // Filter by search term
        if (this.state.searchTerm) {
            filtered = filtered.filter((product: any) =>
                product.title.toLowerCase().includes(this.state.searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(this.state.searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (this.state.selectedCategory) {
            filtered = filtered.filter((product: any) => 
                product.category === this.state.selectedCategory
            );
        }

        this.setState({ 
            filteredProducts: filtered,
            first: 0,
            currentPage: 0
        });
    }

    handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ searchTerm: e.target.value }, () => {
            this.handleFilter();
        });
    }

    handleCategoryChange = (e: { value: string | null }) => {
        this.setState({ selectedCategory: e.value || null }, () => {
            this.handleFilter();
        });
    }

    onPageChange = (e: any) => {
        this.setState({
            first: e.first,
            rows: e.rows,
            currentPage: e.page
        });
    }

    getPaginatedProducts = () => {
        const start = this.state.first;
        const end = start + this.state.rows;
        return this.state.filteredProducts.slice(start, end);
    }
    render() {

        console.log('%cProductPage render', renderStyles);
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-8">
                <div className="text-3xl font-bold text-blue-700 mb-4">Product Page</div>
                <div className="flex items-center space-x-4 mb-8">
                    <p className="text-lg font-semibold text-gray-700">Count: {this.state.count}</p>
                    <Button
                        icon="pi pi-plus"
                        label="Increment"
                        onClick={() => this.setState({ count: this.state.count + 1 })}
                        className="p-button-primary"
                    />
                </div>
                <div className="w-full max-w-6xl px-4">
                    <h3 className="text-2xl font-semibold mb-6 text-center text-blue-800">Products List</h3>
                    
                    {/* Filters Section */}
                    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col">
                                <label htmlFor="search" className="text-sm font-semibold text-gray-700 mb-2">
                                    Search Products
                                </label>
                                <div className="relative w-full">
                                    <i className="pi pi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <InputText
                                        id="search"
                                        value={this.state.searchTerm}
                                        onChange={this.handleSearchChange}
                                        placeholder="Search by name or description..."
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="category" className="text-sm font-semibold text-gray-700 mb-2">
                                    Filter by Category
                                </label>
                                <Dropdown
                                    id="category"
                                    value={this.state.selectedCategory}
                                    options={this.state.categories}
                                    onChange={this.handleCategoryChange}
                                    placeholder="All Categories"
                                    className="w-full"
                                    showClear
                                />
                            </div>
                        </div>
                        <div className="mt-4 text-sm text-gray-600">
                            Showing {this.state.filteredProducts.length} of {this.state.products.length} products
                        </div>
                    </div>

                    {/* Products Grid */}
                    {this.getPaginatedProducts().length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                                {this.getPaginatedProducts().map((product: any) => (
                            <div
                                key={product.id}
                                className="bg-white shadow-lg hover:shadow-2xl transition-shadow border border-blue-200 rounded-xl p-6 flex flex-col items-start"
                            >
                                <h4 className="text-lg font-bold text-blue-700 mb-2">{product.title}</h4>
                                <p className="text-gray-500 mb-3 line-clamp-3">{product.description}</p>
                                <div className="mt-auto flex items-center justify-between w-full">
                                    <span className="text-xl font-semibold text-green-600">${product.price}</span>
                                    {product.thumbnail &&
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="ml-2 w-16 h-16 object-cover rounded-lg shadow"
                                        />
                                    }
                                </div>
                            </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="bg-white p-4 rounded-lg shadow-md">
                                <Paginator
                                    first={this.state.first}
                                    rows={this.state.rows}
                                    totalRecords={this.state.filteredProducts.length}
                                    rowsPerPageOptions={[6, 12, 24, 48]}
                                    onPageChange={this.onPageChange}
                                    template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                                />
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-lg shadow-md">
                            <i className="pi pi-search text-4xl text-gray-400 mb-4"></i>
                            <p className="text-xl text-gray-600">No products found matching your filters</p>
                            <Button
                                label="Clear Filters"
                                onClick={() => this.setState({ 
                                    searchTerm: '', 
                                    selectedCategory: null,
                                    first: 0,
                                    currentPage: 0
                                }, () => this.handleFilter())}
                                className="mt-4"
                            />
                        </div>
                    )}
                </div>
            </div>
        )
    }
}

export default ProductPage