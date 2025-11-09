import { useGetProducts } from '@/hooks/useProductApi';
import React from 'react';

export const ProductManager: React.FC = () => {
  // Fix: Properly destructure the SWR return object
  const productsResult = useGetProducts();
  const { data: products, error, isLoading, mutate: refetchProducts } = productsResult;
  
  /* const electronicsResult = useProductsByCategory(ProductCategory.ELECTRONICS);
  const { data: electronicsProducts } = electronicsResult;
  
  const createProductMutation = useCreateProduct();
  const { trigger: createProduct, isMutating: isCreating } = createProductMutation;
  
  const updateProductMutation = useUpdateProduct();
  const { trigger: updateProduct, isMutating: isUpdating } = updateProductMutation;
  
  const deleteProductMutation = useDeleteProduct();
  const { trigger: deleteProduct, isMutating: isDeleting } = deleteProductMutation;
  
  const updateAvailabilityMutation = useUpdateProductAvailability();
  const { trigger: updateAvailability, isMutating: isUpdatingAvailability } = updateAvailabilityMutation;
  
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(ProductCategory.ELECTRONICS);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState<CreateProductRequest>({
    productId: '',
    productName: '',
    productDetails: {
      productCategory: ProductCategory.ELECTRONICS,
      productAvailability: 0,
      productImageLink: '',
    }
  });

  const handleCreateProduct = async () => {
    if (!newProduct.productId.trim()) return;
    
    try {
      await createProduct(newProduct);
      // Reset form
      setNewProduct({
        productId: '',
        productName: '',
        productDetails: {
          productCategory: ProductCategory.ELECTRONICS,
          productAvailability: 0,
          productImageLink: '',
        }
      });
    } catch (error) {
      console.error('Error creating product:', error);
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;
    
    try {
      await updateProduct({ 
        id: editingProduct._id, 
        data: {
          productName: editingProduct.productName,
          productDetails: editingProduct.productDetails,
        }
      });
      setEditingProduct(null);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await deleteProduct(productId);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleUpdateAvailability = async (productId: string, newAvailability: number) => {
    try {
      await updateAvailability({ id: productId, availability: newAvailability });
    } catch (error) {
      console.error('Error updating availability:', error);
    }
  }; */

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <div>Loading products...</div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
          Using Axios + SWR for product management
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div style={{ color: 'red', padding: '20px' }}>
        <strong>Error:</strong> {error.message}
        <button onClick={() => refetchProducts()} style={{ marginLeft: '10px' }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product Manager (Axios + SWR)</h1>
      
      {/* Refresh Button */}
      <button onClick={() => refetchProducts()}>
        Refresh Products
      </button>

      {/* Create Product Form */}
      {/* <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h3>Create New Product</h3>
        <div style={{ display: 'grid', gap: '10px', maxWidth: '400px' }}>
          <input
            type="text"
            placeholder="Product ID"
            value={newProduct.productId}
            onChange={(e) => setNewProduct(prev => ({ ...prev, productId: e.target.value }))}
          />
          <input
            type="text"
            placeholder="Product Name (optional)"
            value={newProduct.productName || ''}
            onChange={(e) => setNewProduct(prev => ({ ...prev, productName: e.target.value }))}
          />
          <select
            value={newProduct.productDetails.productCategory}
            onChange={(e) => setNewProduct(prev => ({
              ...prev,
              productDetails: { ...prev.productDetails, productCategory: e.target.value as ProductCategory }
            }))}
          >
            {Object.values(ProductCategory).map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Availability"
            min="0"
            value={newProduct.productDetails.productAvailability}
            onChange={(e) => setNewProduct(prev => ({
              ...prev,
              productDetails: { ...prev.productDetails, productAvailability: parseInt(e.target.value) || 0 }
            }))}
          />
          <input
            type="url"
            placeholder="Image Link (optional)"
            value={newProduct.productDetails.productImageLink || ''}
            onChange={(e) => setNewProduct(prev => ({
              ...prev,
              productDetails: { ...prev.productDetails, productImageLink: e.target.value }
            }))}
          />
          <button 
            onClick={handleCreateProduct} 
            disabled={!newProduct.productId.trim() || isCreating}
          >
            {isCreating ? 'Creating...' : 'Create Product'}
          </button>
        </div>
      </div> */}

      {/* Electronics Products Section */}
      {/* <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h3>Electronics Products ({electronicsProducts?.length || 0})</h3>
        {electronicsProducts && electronicsProducts.length > 0 ? (
          <div style={{ display: 'grid', gap: '10px' }}>
            {electronicsProducts.slice(0, 3).map(product => (
              <div key={product._id} style={{ padding: '10px', backgroundColor: '#f0f8ff', borderRadius: '3px' }}>
                <strong>{product.productName || product.productId}</strong>
                <div>Availability: {product.productDetails.productAvailability}</div>
              </div>
            ))}
          </div>
        ) : (
          <div>No electronics products found</div>
        )}
      </div> */}

      {/* All Products List */}
      <div className='mt-5'>
        <h3>All Products ({products?.length || 0})</h3>
        {products && products.length > 0 ? (
          <div className='grid gap-5'>
            {products.map(product => (
              <div key={product._id} className='p-4 bg-[#f5f5f5] border border-[#ddd] rounded-md'>
                <div className='flex justify-between items-start'>
                  <div>
                    <h4>{product.productName || product.productId}</h4>
                    <p><strong>ID:</strong> {product.productId}</p>
                    <p><strong>Category:</strong> {product.productDetails.productCategory}</p>
                    <p><strong>Availability:</strong> {product.productDetails.productAvailability}</p>
                    {product.productDetails.productImageLink && (
                      <p><strong>Image:</strong> <a href={product.productDetails.productImageLink} target="_blank" rel="noopener noreferrer">View</a></p>
                    )}
                  </div>
                  {/* <div style={{ display: 'flex', gap: '5px', flexDirection: 'column' }}>
                    <button 
                      onClick={() => setEditingProduct(product)}
                      disabled={isUpdating}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product._id)}
                      disabled={isDeleting}
                      style={{ backgroundColor: '#ff4444', color: 'white' }}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleUpdateAvailability(product._id, product.productDetails.productAvailability + 10)}
                      disabled={isUpdatingAvailability}
                      style={{ backgroundColor: '#44ff44', color: 'black' }}
                    >
                      +10 Stock
                    </button>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>No products found</div>
        )}
      </div>

      {/* Edit Product Modal */}
      {/* {editingProduct && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center' 
        }}>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '10px', 
            maxWidth: '500px', 
            width: '90%' 
          }}>
            <h3>Edit Product</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <input
                type="text"
                placeholder="Product Name"
                value={editingProduct.productName || ''}
                onChange={(e) => setEditingProduct(prev => 
                  prev ? { ...prev, productName: e.target.value } : null
                )}
              />
              <select
                value={editingProduct.productDetails.productCategory}
                onChange={(e) => setEditingProduct(prev => 
                  prev ? {
                    ...prev,
                    productDetails: { 
                      ...prev.productDetails, 
                      productCategory: e.target.value as ProductCategory 
                    }
                  } : null
                )}
              >
                {Object.values(ProductCategory).map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Availability"
                min="0"
                value={editingProduct.productDetails.productAvailability}
                onChange={(e) => setEditingProduct(prev => 
                  prev ? {
                    ...prev,
                    productDetails: { 
                      ...prev.productDetails, 
                      productAvailability: parseInt(e.target.value) || 0 
                    }
                  } : null
                )}
              />
              <input
                type="url"
                placeholder="Image Link"
                value={editingProduct.productDetails.productImageLink || ''}
                onChange={(e) => setEditingProduct(prev => 
                  prev ? {
                    ...prev,
                    productDetails: { 
                      ...prev.productDetails, 
                      productImageLink: e.target.value 
                    }
                  } : null
                )}
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  onClick={handleUpdateProduct} 
                  disabled={isUpdating}
                >
                  {isUpdating ? 'Updating...' : 'Update Product'}
                </button>
                <button onClick={() => setEditingProduct(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};