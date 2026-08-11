'use client';

import React, { useState, useEffect } from 'react';
import { getAllMenuItems, getMenuItemsByCategory, menuCategories, businessInfo } from '@/data/businessInfo';
import { MenuItem, OrderFormData } from '@/types';
import { validateOrderForm } from '@/utils/validation';
import { Clock, ShoppingBag, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { trackFormSubmission, trackPurchase } from '@/lib/analytics';

interface OrderItem extends MenuItem {
  quantity: number;
}

export default function OrderForm() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    phone: '',
    pickupTime: '',
    orderDetails: '',
    specialInstructions: ''
  });
  const [selectedCategory, setSelectedCategory] = useState('coffee');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate pickup time options (current time + 15 minutes to +3 hours)
  const generatePickupTimes = () => {
    const times: string[] = [];
    const now = new Date();
    
    // Start from 15 minutes from now
    const startTime = new Date(now.getTime() + 15 * 60 * 1000);
    
    // Generate times every 15 minutes for the next 3 hours
    for (let i = 0; i < 12; i++) {
      const time = new Date(startTime.getTime() + i * 15 * 60 * 1000);
      const hours = time.getHours();
      const minutes = time.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, '0');
      
      times.push(`${displayHours}:${displayMinutes} ${ampm}`);
    }
    
    return times;
  };

  const pickupTimes = generatePickupTimes();

  // Add item to order
  const addToOrder = (item: MenuItem) => {
    const existingItem = orderItems.find(orderItem => orderItem.id === item.id);
    
    if (existingItem) {
      setOrderItems(orderItems.map(orderItem =>
        orderItem.id === item.id
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      ));
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }]);
    }
  };

  // Remove item from order
  const removeFromOrder = (itemId: string) => {
    setOrderItems(orderItems.filter(item => item.id !== itemId));
  };

  // Update item quantity
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromOrder(itemId);
      return;
    }
    
    setOrderItems(orderItems.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  // Calculate total price
  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + (item.price.amount * item.quantity), 0);
  };

  // Update order details when items change
  useEffect(() => {
    const orderDetails = orderItems
      .map(item => `${item.quantity}x ${item.name} - ${item.price.amount * item.quantity} ETB`)
      .join('\n');
    
    setFormData(prev => ({ ...prev, orderDetails }));
  }, [orderItems]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validation = validateOrderForm(formData);
    
    if (!validation.isValid) {
      const fieldErrors: Record<string, string> = {};
      validation.errors.forEach(error => {
        const field = error.split(':')[0];
        fieldErrors[field] = error.split(': ')[1];
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    if (orderItems.length === 0) {
      setErrors({ orderDetails: 'Please add at least one item to your order' });
      setIsSubmitting(false);
      return;
    }

    // In a real app, this would send the order to a backend
    // For now, we'll simulate the submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      const totalValue = calculateTotal();
      const transactionId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Track successful order as conversion and purchase
      trackFormSubmission('order', {
        totalValue: totalValue,
        itemCount: orderItems.length,
        pickupTime: formData.pickupTime,
        form_location: 'order_page',
        business_location: 'Wesen, Addis Ababa'
      });
      
      // Track as ecommerce purchase event
      trackPurchase(transactionId, orderItems, totalValue);
      
      setIsSubmitted(true);
      setIsSubmitting(false);
      
      // Reset form after successful submission
      setTimeout(() => {
        setOrderItems([]);
        setFormData({
          name: '',
          phone: '',
          pickupTime: '',
          orderDetails: '',
          specialInstructions: ''
        });
        setIsSubmitted(false);
      }, 5000);
      
    } catch (error) {
      setErrors({ submit: 'Failed to submit order. Please try calling us instead.' });
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto text-center p-8 bg-accent-green/10 rounded-xl">
        <CheckCircle2 className="w-16 h-16 text-accent-green mx-auto mb-4" />
        <h2 className="heading-md text-accent-green mb-4">Order Received!</h2>
        <p className="text-lg mb-4">
          Thank you, {formData.name}! Your order has been received and will be ready for pickup at {formData.pickupTime}.
        </p>
        <p className="text-text-light mb-6">
          We'll call you at {formData.phone} if we have any questions about your order.
        </p>
        <div className="bg-white p-4 rounded-lg mb-6">
          <h3 className="font-semibold mb-2">Order Summary:</h3>
          <div className="text-sm text-left">
            {orderItems.map(item => (
              <div key={item.id} className="flex justify-between py-1">
                <span>{item.quantity}x {item.name}</span>
                <span>{item.price.amount * item.quantity} ETB</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-2 font-semibold flex justify-between">
              <span>Total:</span>
              <span>{calculateTotal()} ETB</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-text-light">
          Estimated preparation time: 10-15 minutes
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 text-center">
        <h2 className="heading-lg text-primary-brown mb-4">Place Your Order</h2>
        <p className="text-text-light">
          Select items from our menu and we'll have your order ready for pickup
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Menu Selection */}
        <div className="space-y-6">
          <h3 className="heading-md text-primary-brown">Select Items</h3>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {menuCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-brown text-white'
                    : 'bg-gray-100 text-text-dark hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="space-y-3">
            {getMenuItemsByCategory(selectedCategory).map(item => (
              <div key={item.id} className="bg-white border rounded-lg p-4 flex justify-between items-center">
                <div className="flex-1">
                  <h4 className="font-semibold text-primary-brown">{item.name}</h4>
                  <p className="text-sm text-text-light line-clamp-2">{item.description}</p>
                  <p className="font-medium text-primary-brown mt-1">{item.price.amount} ETB</p>
                </div>
                <button
                  onClick={() => addToOrder(item)}
                  className="bg-primary-brown text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-brown/90 transition-colors ml-4"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Order Form */}
        <div className="space-y-6">
          <h3 className="heading-md text-primary-brown">Order Details</h3>
          
          {/* Order Items */}
          {orderItems.length > 0 && (
            <div className="bg-secondary-cream/30 rounded-lg p-4">
              <h4 className="font-semibold mb-3 flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Your Order
              </h4>
              <div className="space-y-2 mb-4">
                {orderItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex-1">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-sm text-text-light ml-2">{item.price.amount} ETB each</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-gray-200 rounded text-sm hover:bg-gray-300"
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-gray-200 rounded text-sm hover:bg-gray-300"
                      >
                        +
                      </button>
                      <span className="font-medium ml-2 min-w-[60px] text-right">
                        {item.price.amount * item.quantity} ETB
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 flex justify-between font-bold">
                <span>Total:</span>
                <span>{calculateTotal()} ETB</span>
              </div>
            </div>
          )}

          {/* Customer Information Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-primary-brown focus:border-transparent`}
                placeholder="Enter your full name"
                required
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-primary-brown focus:border-transparent`}
                placeholder="e.g., 09XX XX XX XX"
                required
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="pickupTime" className="block text-sm font-medium mb-1">
                Pickup Time *
              </label>
              <select
                id="pickupTime"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg ${errors.pickupTime ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-primary-brown focus:border-transparent`}
                required
              >
                <option value="">Select pickup time</option>
                {pickupTimes.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              {errors.pickupTime && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.pickupTime}
                </p>
              )}
              <p className="text-sm text-text-light mt-1 flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                Orders typically ready in 10-15 minutes
              </p>
            </div>

            <div>
              <label htmlFor="specialInstructions" className="block text-sm font-medium mb-1">
                Special Instructions (Optional)
              </label>
              <textarea
                id="specialInstructions"
                name="specialInstructions"
                value={formData.specialInstructions}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-brown focus:border-transparent"
                placeholder="e.g., Extra hot, less sugar, etc."
              />
            </div>

            {errors.orderDetails && (
              <p className="text-red-500 text-sm flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.orderDetails}
              </p>
            )}

            {errors.submit && (
              <p className="text-red-500 text-sm flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.submit}
              </p>
            )}

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting || orderItems.length === 0}
                className="flex-1 bg-primary-brown text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-brown/90 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Submitting...' : `Place Order (${calculateTotal()} ETB)`}
              </button>
              
              <button
                type="button"
                onClick={() => window.location.href = `tel:${businessInfo.contact.phone}`}
                className="flex items-center gap-2 bg-accent-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-green/90 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Instead
              </button>
            </div>
          </form>

          <div className="text-sm text-text-light bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Payment Information:</h4>
            <p>Payment is due at pickup. We accept cash, Telebirr, and CBE Mobile Banking.</p>
          </div>
        </div>
      </div>
    </div>
  );
}