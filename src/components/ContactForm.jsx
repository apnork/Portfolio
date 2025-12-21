import { useState } from 'react';

/**
 * Contact and booking form component
 * Handles form validation and submission for meeting requests
 */
const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    purpose: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const purposeOptions = [
    { value: '', label: 'Select purpose...' },
    { value: 'hiring', label: 'Hiring discussion' },
    { value: 'freelance', label: 'Freelance / consulting' },
    { value: 'mentorship', label: 'Technical mentorship' },
    { value: 'general', label: 'General inquiry' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.purpose) {
      newErrors.purpose = 'Please select a purpose';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Mock submission - log to console
      console.log('Form submitted:', formData);
      
      // Show success message
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          purpose: '',
          preferredDate: '',
          preferredTime: '',
          message: ''
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-textPrimary mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200 ${
              errors.fullName ? 'border-red-500' : 'border-borderSubtle'
            }`}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-textPrimary mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200 ${
              errors.email ? 'border-red-500' : 'border-borderSubtle'
            }`}
            placeholder="your.email@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Purpose of Meeting */}
        <div>
          <label htmlFor="purpose" className="block text-sm font-medium text-textPrimary mb-2">
            Purpose of Meeting <span className="text-red-500">*</span>
          </label>
          <select
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200 ${
              errors.purpose ? 'border-red-500' : 'border-borderSubtle'
            }`}
          >
            {purposeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.purpose && (
            <p className="mt-1 text-sm text-red-600">{errors.purpose}</p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-textPrimary mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            id="preferredDate"
            name="preferredDate"
            value={formData.preferredDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-borderSubtle rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200"
          />
        </div>

        {/* Preferred Time */}
        <div>
          <label htmlFor="preferredTime" className="block text-sm font-medium text-textPrimary mb-2">
            Preferred Time
          </label>
          <input
            type="time"
            id="preferredTime"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-borderSubtle rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200"
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-textPrimary mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2 border border-borderSubtle rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200"
            placeholder="Tell me more about what you'd like to discuss..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full btn-primary"
        >
          Submit Request
        </button>

        {/* Success Message */}
        {isSubmitted && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            <p className="font-medium">Thank you for your request!</p>
            <p className="text-sm mt-1">I'll get back to you soon.</p>
          </div>
        )}
      </form>

      {/* Booking Section */}
      <div className="mt-12 bg-bgSoft rounded-xl p-8 text-center border border-borderSubtle">
        <h3 className="text-2xl font-semibold text-textPrimary mb-4">Book Time With Me</h3>
        <p className="text-textSecondary mb-6">
          I'm available for 30-minute and 60-minute calls to discuss career opportunities,
          architecture reviews, or consulting engagements.
        </p>
        <button
          className="btn-primary"
          onClick={() => {
            // Placeholder for future calendar integration
            alert('Calendar integration coming soon! For now, please use the contact form above.');
          }}
        >
          Schedule via Calendar
        </button>
      </div>
    </div>
  );
};

export default ContactForm;

