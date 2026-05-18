import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Star, MapPin, Check } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function SubscriptionSelection() {
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const { user } = useAuth();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSuccess, setReviewSuccess] = useState<string | null>(null);

  const handleSubmitReview = async () => {
    if (!service) return;
    setReviewError(null);
    setReviewSuccess(null);

    if (!reviewText.trim()) {
      setReviewError('Please write a review before submitting.');
      return;
    }

    const reviewPayload = {
      customerName: user?.name || 'Anonymous',
      rating: reviewRating,
      comment: reviewText.trim(),
      date: new Date().toLocaleDateString()
    };

    try {
      const response = await fetch(`${API_BASE_URL}/services/${serviceId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewPayload)
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        const message = result?.message || 'Unable to submit your review right now. Please try again later.';
        setReviewError(message);
        return;
      }

      setService(result.service);
      setReviewText('');
      setReviewRating(5);
      setReviewSubmitted(true);
      setReviewSuccess('Thank you! Your review was submitted successfully.');
    } catch (error) {
      setReviewError('There was a network issue submitting your review. Please try again.');
      console.error('Failed to save review:', error);
    }
  };

  useEffect(() => {
    if (!user || !serviceId) {
      navigate('/customer/browse-services');
      return;
    }

    const fetchService = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/services/${serviceId}`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          navigate('/customer/browse-services');
          return;
        }

        setService(result.service);
      } catch (error) {
        console.error('Failed to load service details:', error);
        navigate('/customer/browse-services');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [user, serviceId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
        <div className="rounded-3xl bg-white p-8 shadow-lg text-center">
          <p className="text-lg font-medium text-slate-900">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (!service) return null;

  const plans = [
    {
      id: 'daily',
      name: 'Daily',
      price: Math.max(199, Math.round(service.price * 0.16)),
      period: '1 day',
      savings: 5,
      popular: false
    },
    {
      id: 'weekly',
      name: 'Weekly',
      price: Math.max(499, Math.round(service.price * 0.38)),
      period: '1 week',
      savings: 12,
      popular: false
    },
    {
      id: 'monthly',
      name: 'Monthly',
      price: Math.max(799, Math.round(service.price * 0.75)),
      period: '1 month',
      savings: 18,
      popular: true
    }
  ];

  const selectedPlanDetails = plans.find(p => p.id === selectedPlan);

  const handleProceedToPayment = () => {
    navigate('/customer/payment', {
      state: {
        service,
        plan: selectedPlan,
        price: selectedPlanDetails?.price
      }
    });
  };

  return (
    <div className="min-h-screen bg-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {/* Servease Logo */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <h1 className="text-2xl text-pink-600 font-bold">Servease</h1>
          </div>
          <button
            onClick={() => navigate('/customer/browse-services')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Services
          </button>
          <h1 className="text-3xl text-gray-900">Subscribe to Service</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Service Details */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                {service.subcategory || service.category}
              </span>
              <h2 className="text-2xl mt-3 mb-2 text-gray-900">{service.title}</h2>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-gray-700">{service.rating?.toFixed ? service.rating.toFixed(1) : service.rating}</span>
                </div>
                <span className="text-gray-500">•</span>
                <span className="text-gray-600">{service.reviews} reviews</span>
              </div>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="w-4 h-4 mr-2" />
                {service.location}
              </div>
              <p className="text-gray-600">{service.description}</p>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section - Dynamic Reviews from Mock Data */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <h3 className="text-2xl mb-6 text-gray-900">Customer Reviews</h3>
          {service.customerReviews && service.customerReviews.length > 0 ? (
            <div className="space-y-6">
              {service.customerReviews.map((review: any, index: number) => (
                <div key={index} className={`${index < service.customerReviews.length - 1 ? 'border-b border-gray-100 pb-6' : 'pb-0'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold">
                        {review.customerName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{review.customerName}</p>
                        <p className="text-xs text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No reviews yet. Be the first to review this service!</p>
            </div>
          )}

          <div className="mt-10 border-t border-slate-200 pt-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-3">Leave your review</h4>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star as 1 | 2 | 3 | 4 | 5)}
                      className={`rounded-full p-2 transition ${reviewRating === star ? 'bg-yellow-100 text-yellow-600' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                      <Star className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your review</label>
                <textarea
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                  placeholder="Share your experience with this service provider..."
                />
              </div>
              <button
                type="button"
                onClick={handleSubmitReview}
                className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Submit review
              </button>
              {reviewError && (
                <p className="text-sm text-red-700">{reviewError}</p>
              )}
              {reviewSuccess && (
                <p className="text-sm text-green-700">{reviewSuccess}</p>
              )}
            </div>
          </div>
        </div>

        {/* Subscription Plans */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <h3 className="text-2xl mb-6 text-gray-900">Choose Your Plan</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(plan => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id as any)}
                className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
                  selectedPlan === plan.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs">
                      Most Popular
                    </span>
                  </div>
                )}

                {selectedPlan === plan.id && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <h4 className="text-xl mb-2 text-gray-900">{plan.name}</h4>
                <div className="mb-4">
                  <span className="text-3xl text-gray-900">₹{plan.price}</span>
                  <span className="text-gray-600 text-sm">/{plan.period}</span>
                </div>

                {plan.savings && (
                  <div className="mb-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                      Save {plan.savings}%
                    </span>
                  </div>
                )}

                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>24/7 Support</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Priority Scheduling</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Quality Guarantee</span>
                  </li>
                  {plan.id !== 'monthly' && (
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Free Maintenance</span>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Summary and Action */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h3 className="text-xl mb-4 text-gray-900">Subscription Summary</h3>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Service Provider:</span>
              <span className="text-gray-900">{service.providerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Service Type:</span>
              <span className="text-gray-900">{service.subcategory || service.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Plan:</span>
              <span className="text-gray-900">{selectedPlanDetails?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="text-gray-900">{selectedPlanDetails?.period}</span>
            </div>
            <div className="border-t pt-3 flex justify-between items-center">
              <span className="text-xl text-gray-900">Total:</span>
              <span className="text-2xl text-gray-900">₹{selectedPlanDetails?.price}</span>
            </div>
          </div>

          <button
            onClick={handleProceedToPayment}
            className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
