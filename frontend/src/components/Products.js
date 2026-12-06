import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [newProduct, setNewProduct] = useState({ reference: '', name: '', quantity: '', price: '', expiryDate: '' });
    const productsPerPage = 7;

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/products/');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const handleAddProduct = async () => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/products/', {
                reference: newProduct.reference,
                name: newProduct.name,
                quantity: newProduct.quantity,
                price: newProduct.price,
                expiry_date: newProduct.expiryDate
            });
            setProducts([...products, response.data]);
            setNewProduct({ reference: '', name: '', quantity: '', price: '', expiryDate: '' });
            setShowAddProduct(false);
            setCurrentPage(1);
        } catch (error) {
            console.error('Error adding product:', error);
        }
    };

    const handleUpdateProduct = async (id, field, value) => {
        const updatedProduct = { ...products.find(product => product.id === id), [field]: value };
        try {
            await axios.put(`http://127.0.0.1:8000/api/products/${id}/`, updatedProduct);
            setProducts(products.map(product => (product.id === id ? updatedProduct : product)));
        } catch (error) {
            console.error('Error updating product:', error);
        }
    };

    const handleDeleteProduct = async (id) => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/products/${id}/`);
            setProducts(products.filter(product => product.id !== id));
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleChangeNewProduct = (e) => {
        const { name, value } = e.target;
        setNewProduct(prevState => ({ ...prevState, [name]: value }));
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.reference.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <div className="products-container">
            {isEditMode && (
                <div className="edit-mode-controls">
                    <button className="save-button" onClick={() => setIsEditMode(false)}>Terminer la Modification</button>
                </div>
            )}

            <div className="header">
                <h2 className="table-title">Détails du Stock</h2>
                <input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="search-input"
                />
            </div>

            {showAddProduct ? (
                <div className="add-product-form">
                    <input
                        type="text"
                        name="reference"
                        placeholder="Référence"
                        value={newProduct.reference}
                        onChange={handleChangeNewProduct}
                    />
                    <input
                        type="text"
                        name="name"
                        placeholder="Nom"
                        value={newProduct.name}
                        onChange={handleChangeNewProduct}
                    />
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantité"
                        value={newProduct.quantity}
                        onChange={handleChangeNewProduct}
                    />
                    <input
                        type="number"
                        name="price"
                        placeholder="Prix"
                        value={newProduct.price}
                        onChange={handleChangeNewProduct}
                    />
                    <input
                        type="date"
                        name="expiryDate"
                        placeholder="Date d'expiration"
                        value={newProduct.expiryDate}
                        onChange={handleChangeNewProduct}
                    />
                    <button onClick={handleAddProduct}>Ajouter</button>
                    <button onClick={() => setShowAddProduct(false)}>Annuler</button>
                </div>
            ) : (
                <div className="edit-mode-toggle">
                    <button className="edit-button" onClick={() => setShowAddProduct(true)}>Ajouter un Produit</button>
                    <button className="edit-button" onClick={() => setIsEditMode(true)}>Activer la Modification</button>
                </div>
            )}

            <table className="products-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Numéro de Référence</th>
                        <th>Nom</th>
                        <th>Quantité</th>
                        <th>Prix</th>
                        <th>Date d'Expiration</th>
                        {isEditMode && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {currentProducts.map((product, index) => (
                        <tr key={product.id}>
                            <td>{index + 1 + (currentPage - 1) * productsPerPage}</td>
                            <td contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => handleUpdateProduct(product.id, 'reference', e.target.innerText)}>
                                {product.reference}
                            </td>
                            <td contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => handleUpdateProduct(product.id, 'name', e.target.innerText)}>
                                {product.name}
                            </td>
                            <td contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => handleUpdateProduct(product.id, 'quantity', parseInt(e.target.innerText))}>
                                {product.quantity}
                            </td>
                            <td contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => handleUpdateProduct(product.id, 'price', parseFloat(e.target.innerText))}>
                                {product.price}
                            </td>
                            <td>
                                <input
                                    type="date"
                                    defaultValue={product.expiry_date}
                                    disabled={!isEditMode}
                                    onBlur={(e) => handleUpdateProduct(product.id, 'expiry_date', e.target.value)}
                                />
                            </td>
                            {isEditMode && (
                                <td>
                                    <button onClick={() => handleDeleteProduct(product.id)}>Supprimer</button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="pagination">
                <button onClick={handlePrevPage} disabled={currentPage === 1}>Précédent</button>
                <span>{currentPage} / {totalPages}</span>
                <button onClick={handleNextPage} disabled={currentPage === totalPages}>Suivant</button>
            </div>
        </div>
    );
};

export default Products;



