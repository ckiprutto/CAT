
import React, { Component } from 'react';
import axios from 'axios';
import ProductList from './ProductList';
import NewProductForm from './NewProductForm';
import ProductDetail from './ProductDetail';
import AddProduct from './AddProduct';
import EditProductForm from './EditProductForm';

class ProductControl extends Component {
    constructor(props) {
        super(props);

        this.state = {
            formVisibleOnPage: false,
            actualProductList: [],
            selectedProduct: null,
            editProduct: false,
            uploadPhoto: null
        };
    }

    // Fetch products from the backend
    componentDidMount() {
        axios.get('/api/products')
            .then(res => {
                this.setState({
                    actualProductList: res.data
                });
            })
            .catch(error => {
                console.error('Error fetching products:', error);
            });
    }

    handleEditProductClick = () => {
        this.setState({
            editProduct: true
        });
    };

    handleAddButtonClick = (id) => {
        const buyProduct = this.state.actualProductList.find(
            product => product._id === id
        );

        if (!buyProduct) return;

        const updatedProduct = {
            ...buyProduct,
            quantity: buyProduct.quantity - 1
        };

        if (updatedProduct.quantity <= 0) {
            updatedProduct.quantity = 'Product is not Available';
        }

        this.setState({
            selectedProduct: updatedProduct
        });
    };

    handleClick = () => {
        if (this.state.editProduct) {
            this.setState({
                editProduct: false
            });
        } else if (this.state.selectedProduct !== null) {
            this.setState({
                formVisibleOnPage: false,
                selectedProduct: null
            });
        } else {
            this.setState(prevState => ({
                formVisibleOnPage: !prevState.formVisibleOnPage
            }));
        }
    };

    handlePhotoUpload = (photo) => {
        this.setState({
            uploadPhoto: photo
        });
    };

    // Add a new product
    handleAddingNewProduct = (newProduct) => {
        axios.post('/api/products', newProduct)
            .then(res => {
                this.setState(prevState => ({
                    actualProductList: [
                        ...prevState.actualProductList,
                        res.data
                    ],
                    formVisibleOnPage: false
                }));
            })
            .catch(error => {
                console.error('Error adding product:', error);
            });
    };

    // Delete a product
    handleDeletingProduct = (id) => {
        axios.delete('/api/products/' + id)
            .then(res => {
                this.setState(prevState => ({
                    actualProductList: prevState.actualProductList.filter(
                        product => product._id !== id
                    ),
                    formVisibleOnPage: false,
                    selectedProduct: null
                }));
                console.log(res.data);
            })
            .catch(error => {
                console.error('Error deleting product:', error);
            });
    };

    // Select a product
    handleChangingSelectedProduct = (id) => {
        const selectedProduct = this.state.actualProductList.find(
            product => product._id === id
        );

        this.setState({
            selectedProduct: selectedProduct
        });
    };

    // Edit a product
    handleEditingProduct = (editedProduct) => {
        axios.put(
            '/api/products/' + this.state.selectedProduct._id,
            editedProduct
        )
            .then(res => {
                this.setState(prevState => ({
                    actualProductList: prevState.actualProductList.map(
                        product =>
                            product._id === res.data._id ? res.data : product
                    ),
                    selectedProduct: null,
                    editProduct: false,
                    formVisibleOnPage: false
                }));
            })
            .catch(error => {
                console.error('Error editing product:', error);
            });
    };

    render() {
        let currentlyVisibleState = null;
        let buttonText = null;

        if (this.state.editProduct) {
            currentlyVisibleState = (
                <EditProductForm
                    product={this.state.selectedProduct}
                    onEditProduct={this.handleEditingProduct}
                />
            );
            buttonText = 'Back to Product Detail';
        } else if (this.state.selectedProduct !== null) {
            currentlyVisibleState = (
                <ProductDetail
                    product={this.state.selectedProduct}
                    onBuyButtonClick={this.handleAddButtonClick}
                    onDeleteProduct={this.handleDeletingProduct}
                    onEditProductClick={this.handleEditProductClick}
                />
            );
            buttonText = 'Back to product list';
        } else if (this.state.formVisibleOnPage) {
            currentlyVisibleState = (
                <NewProductForm
                    onNewProductCreation={this.handleAddingNewProduct}
                    onPhotoUpload={this.handlePhotoUpload}
                />
            );
            buttonText = 'Back to product list';
        } else {
            currentlyVisibleState = (
                <ProductList
                    productList={this.state.actualProductList}
                    onProductSelection={this.handleChangingSelectedProduct}
                />
            );
            buttonText = 'Add a product';
        }

        return (
            <React.Fragment>
                <AddProduct
                    buttonText={buttonText}
                    whenButtonClicked={this.handleClick}
                />

                {currentlyVisibleState}
            </React.Fragment>
        );
    }
}

export default ProductControl;
