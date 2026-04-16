import React, { useState, useEffect } from 'react';
import { X, Upload, Plus } from 'lucide-react';
import Button from './Button';
import Input from './Input';
import api from '../services/api';
import { toast } from 'react-hot-toast';

const RoomForm = ({ room, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    amenities: [],
    images: [],
  });
  const [uploading, setUploading] = useState(false);
  const [previewImages, setPreviewImages] = useState([]);

  useEffect(() => {
    if (room) {
      setFormData({
        title: room.title,
        description: room.description,
        price: room.price,
        location: room.location,
        amenities: room.amenities,
        images: room.images,
      });
      setPreviewImages(room.images);
    }
  }, [room]);

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const formDataUpload = new FormData();
    files.forEach(file => formDataUpload.append('images', file));

    try {
      const res = await api.post('/upload', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const newImages = [...formData.images, ...res.data.data];
      setFormData({ ...formData, images: newImages });
      setPreviewImages([...previewImages, ...res.data.data]);
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
    setPreviewImages(newImages);
  };

  const handleAmenityToggle = (amenity) => {
    const newAmenities = formData.amenities.includes(amenity)
      ? formData.amenities.filter(a => a !== amenity)
      : [...formData.amenities, amenity];
    setFormData({ ...formData, amenities: newAmenities });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (room) {
        await api.put(`/rooms/${room._id}`, formData);
        toast.success('Listing updated');
      } else {
        await api.post('/rooms', formData);
        toast.success('Listing created for review');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save listing');
    }
  };

  const amenityOptions = ['WiFi', 'AC', 'Parking', 'Kitchen', 'Laundry', 'Pool'];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          placeholder="Cozy Studio in Downtown"
        />
        <Input
          label="Location"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          required
          placeholder="New York, NY"
        />
        <Input
          label="Price per month ($)"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
          placeholder="1200"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          className="w-full rounded-lg border border-gray-300 px-3 py-2 h-32 focus:ring-1 focus:ring-primary-500 outline-none"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        ></textarea>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Amenities</label>
        <div className="flex flex-wrap gap-3">
          {amenityOptions.map(option => (
            <button
              key={option}
              type="button"
              onClick={() => handleAmenityToggle(option)}
              className={`px-4 py-2 rounded-full border text-sm transition-all ${
                formData.amenities.includes(option)
                  ? 'bg-primary-600 border-primary-600 text-white'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-primary-600'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Images</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {previewImages.map((src, idx) => (
            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group">
              <img src={src} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          <label className="border-2 border-dashed border-gray-300 rounded-lg aspect-square flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 transition-colors">
            <Upload size={24} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500">{uploading ? 'Uploading...' : 'Add Image'}</span>
            <input type="file" multiple onChange={handleImageChange} className="hidden" accept="image/*" />
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="secondary" onClick={onCancel} type="button">Cancel</Button>
        <Button type="submit" disabled={uploading}>
          {room ? 'Update Listing' : 'Create Listing'}
        </Button>
      </div>
    </form>
  );
};

export default RoomForm;
