'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface ProductFormData {
  name: string;
  category: string;
  subCategory: string;
  price: string;
  discount: string;
  stockStatus: string;
  minOrderQty: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  tasteType: string;
  mainImage: string;
  galleryImages: string[];
  video: string;
  customOptions: Array<{
    name: string;
    price: number;
    available: boolean;
  }>;
  packagingType: string;
  deliveryAvailable: boolean;
  preparationTime: string;
  seoTitle: string;
  seoDescription: string;
  showOnHomepage: boolean;
  featured: boolean;
  status: string;
}

interface ProductFormProps {
  initialData?: any;
  onSubmit?: (data: ProductFormData) => void;
  submitButtonText?: string;
}

const categories = [
  'Meetha Paan',
  'Sada Paan',
  'Flavour Paan',
  'Chocolate Paan',
  'Special Paan',
  'Gulkand',
  'Supari',
  'Mouth Freshener'
];

const tasteTypes = ['Sweet', 'Mild', 'Strong', 'Spicy'];
const stockStatuses = ['In Stock', 'Out of Stock', 'Limited Stock'];

export default function ProductForm({ initialData, onSubmit, submitButtonText = 'Create Product' }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    category: categories[0],
    subCategory: '',
    price: '',
    discount: '0',
    stockStatus: 'In Stock',
    minOrderQty: '1',
    shortDescription: '',
    fullDescription: '',
    ingredients: [],
    tasteType: 'Sweet',
    mainImage: '',
    galleryImages: [],
    video: '',
    customOptions: [],
    packagingType: 'Standard Box',
    deliveryAvailable: true,
    preparationTime: '5-10 minutes',
    seoTitle: '',
    seoDescription: '',
    showOnHomepage: false,
    featured: false,
    status: 'Active'
  });

  const [ingredientInput, setIngredientInput] = useState('');
  const [galleryImageInput, setGalleryImageInput] = useState('');
  const [uploading, setUploading] = useState(false);

  const uploadFile = async (file: File, type: 'image' | 'video'): Promise<string> => {
    const formDataToSend = new FormData();
    formDataToSend.append('file', file);
    formDataToSend.append('type', type);

    const token = localStorage.getItem('auth-token');
    const response = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formDataToSend
    });

    if (!response.ok) {
      throw new Error('File upload failed');
    }

    const result = await response.json();
    return result.url || result.data?.url;
  };

  const handleMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFile(file, 'image');
      setFormData(prev => ({ ...prev, mainImage: url }));
    } catch (error) {
      setError('Failed to upload main image');
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFile(file, 'image');
      setFormData(prev => ({
        ...prev,
        galleryImages: [...prev.galleryImages, url]
      }));
    } catch (error) {
      setError('Failed to upload gallery image');
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFile(file, 'video');
      setFormData(prev => ({ ...prev, video: url }));
    } catch (error) {
      setError('Failed to upload video');
    } finally {
      setUploading(false);
    }
  };

  // Load product data if editing
  useEffect(() => {
    if (initialData && isEditing) {
      setFormData({
        name: initialData.name || '',
        category: initialData.category || categories[0],
        subCategory: initialData.subCategory || '',
        price: initialData.price?.toString() || '',
        discount: initialData.discount?.toString() || '0',
        stockStatus: initialData.stockStatus || 'In Stock',
        minOrderQty: initialData.minOrderQty?.toString() || '1',
        shortDescription: initialData.shortDescription || '',
        fullDescription: initialData.fullDescription || '',
        ingredients: initialData.ingredients || [],
        tasteType: initialData.tasteType || 'Sweet',
        mainImage: initialData.mainImage || '',
        galleryImages: initialData.galleryImages || [],
        video: initialData.video || '',
        customOptions: initialData.customOptions || [],
        packagingType: initialData.packagingType || 'Standard Box',
        deliveryAvailable: initialData.deliveryAvailable !== false,
        preparationTime: initialData.preparationTime || '5-10 minutes',
        seoTitle: initialData.seoTitle || '',
        seoDescription: initialData.seoDescription || '',
        showOnHomepage: initialData.showOnHomepage === true,
        featured: initialData.featured === true,
        status: initialData.status || 'Active'
      });
    }
  }, [initialData, isEditing]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const addIngredient = () => {
    if (ingredientInput.trim()) {
      setFormData(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, ingredientInput.trim()]
      }));
      setIngredientInput('');
    }
  };

  const removeIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index)
    }));
  };

  const addGalleryImage = () => {
    if (galleryImageInput.trim()) {
      setFormData(prev => ({
        ...prev,
        galleryImages: [...prev.galleryImages, galleryImageInput.trim()]
      }));
      setGalleryImageInput('');
    }
  };

  const removeGalleryImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Validation
      if (!formData.name || !formData.price || !formData.shortDescription || !formData.fullDescription || !formData.mainImage) {
        throw new Error('Please fill in all required fields');
      }

      if (onSubmit) {
        onSubmit(formData);
        return;
      }

      // API call - use admin endpoint
      const url = isEditing ? `/api/admin/products/${initialData._id}` : '/api/admin/products';
      const method = isEditing ? 'PUT' : 'POST';

      // Get token from localStorage
      const token = localStorage.getItem('auth-token');
      if (!token) {
        throw new Error('Authentication token not found. Please login again.');
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Failed to save product');
      }

      setSuccess(isEditing ? 'Product updated successfully!' : 'Product created successfully!');
      
      if (!isEditing) {
        // Reset form for new product
        setFormData({
          name: '',
          category: categories[0],
          subCategory: '',
          price: '',
          discount: '0',
          stockStatus: 'In Stock',
          minOrderQty: '1',
          shortDescription: '',
          fullDescription: '',
          ingredients: [],
          tasteType: 'Sweet',
          mainImage: '',
          galleryImages: [],
          video: '',
          customOptions: [],
          packagingType: 'Standard Box',
          deliveryAvailable: true,
          preparationTime: '5-10 minutes',
          seoTitle: '',
          seoDescription: '',
          showOnHomepage: false,
          featured: false,
          status: 'Active'
        });
      }

      // Redirect to products list after 2 seconds
      setTimeout(() => {
        router.push('/admin/products');
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">
        {isEditing ? 'Edit Product' : 'Create New Product'}
      </h2>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sub Category
            </label>
            <input
              type="text"
              name="subCategory"
              value={formData.subCategory}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Discount (%)
            </label>
            <input
              type="number"
              name="discount"
              value={formData.discount}
              onChange={handleInputChange}
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Status
            </label>
            <select
              name="stockStatus"
              value={formData.stockStatus}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {stockStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Order Quantity
            </label>
            <input
              type="number"
              name="minOrderQty"
              value={formData.minOrderQty}
              onChange={handleInputChange}
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Taste Type *
            </label>
            <select
              name="tasteType"
              value={formData.tasteType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              {tasteTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Descriptions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Short Description *
          </label>
          <textarea
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleInputChange}
            rows={3}
            maxLength={200}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            {formData.shortDescription.length}/200 characters
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Description *
          </label>
          <textarea
            name="fullDescription"
            value={formData.fullDescription}
            onChange={handleInputChange}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        {/* Ingredients */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ingredients
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={ingredientInput}
              onChange={(e) => setIngredientInput(e.target.value)}
              placeholder="Add ingredient"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addIngredient())}
            />
            <button
              type="button"
              onClick={addIngredient}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.ingredients.map((ingredient, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
              >
                {ingredient}
                <button
                  type="button"
                  onClick={() => removeIngredient(index)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Main Image *
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="file"
              accept="image/*"
              onChange={handleMainImageUpload}
              disabled={uploading}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="button"
              disabled={uploading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
          {formData.mainImage && (
            <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded flex items-center gap-2">
              <span className="text-green-700 text-sm flex-1 truncate">{formData.mainImage}</span>
              <img 
                src={formData.mainImage} 
                alt="Main" 
                className="w-12 h-12 object-cover rounded"
                onError={() => {}}
              />
            </div>
          )}
          <input
            type="url"
            name="mainImage"
            value={formData.mainImage}
            onChange={handleInputChange}
            placeholder="Or paste image URL"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gallery Images
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="file"
              accept="image/*"
              onChange={handleGalleryImageUpload}
              disabled={uploading}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="button"
              disabled={uploading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
          <div className="flex gap-2 mb-3">
            <input
              type="url"
              value={galleryImageInput}
              onChange={(e) => setGalleryImageInput(e.target.value)}
              placeholder="Or paste image URL"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addGalleryImage())}
            />
            <button
              type="button"
              onClick={addGalleryImage}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.galleryImages.map((image, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                <img 
                  src={image} 
                  alt="Gallery" 
                  className="w-12 h-12 object-cover rounded"
                  onError={() => {}}
                />
                <span className="flex-1 text-sm text-gray-600 truncate">{image}</span>
                <button
                  type="button"
                  onClick={() => removeGalleryImage(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
          
            
            {formData.video && (
              <div className="mb-2 p-2 bg-green-50 border border-green-200 rounded">
                <span className="text-green-700 text-sm truncate block">{formData.video}</span>
              </div>
            )}
            <input
              type="url"
              name="video"
              value={formData.video}
              onChange={handleInputChange}
              placeholder="Or paste video URL"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Packaging Type
              </label>
              <input
                type="text"
                name="packagingType"
                value={formData.packagingType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preparation Time
            </label>
            <input
              type="text"
              name="preparationTime"
              value={formData.preparationTime}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              name="deliveryAvailable"
              checked={formData.deliveryAvailable}
              onChange={handleInputChange}
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Delivery Available
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="showOnHomepage"
              checked={formData.showOnHomepage}
              onChange={handleInputChange}
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Show on Homepage
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleInputChange}
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Featured Product
            </label>
          </div>
        </div>

        {/* SEO Fields */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">SEO Settings</h3>
          
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Title
              </label>
              <input
                type="text"
                name="seoTitle"
                value={formData.seoTitle}
                onChange={handleInputChange}
                maxLength={60}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.seoTitle.length}/60 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Description
              </label>
              <textarea
                name="seoDescription"
                value={formData.seoDescription}
                onChange={handleInputChange}
                rows={3}
                maxLength={160}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.seoDescription.length}/160 characters
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : submitButtonText}
          </button>
        </div>
      </form>
    </div>
  );
}