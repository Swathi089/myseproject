// Mock data and localStorage utilities

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'customer' | 'provider';
  address?: string;
  serviceType?: string;
  serviceArea?: string;
  status?: 'active' | 'pending';
  rating?: number;
  completedJobs?: number;
}

export interface Service {
  id: string;
  providerId: string;
  providerName: string;
  providerProfileImage?: string;
  title: string;
  serviceType?: string;
  category: string;
  subcategory: string;
  description: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  monthlyPrice: number;
  quarterlyPrice: number;
  annualPrice: number;
  image: string;
  experience: number;
  availability: string;
  tags: string[];
  bookingCount: number;
  estimatedDuration: string;
  createdAt?: string;
  updatedAt?: string;
  customerReviews?: Array<{
    customerName: string;
    rating: number;
    comment: string;
    date: string;
  }>;
}

export const SERVICE_CATEGORIES: Record<string, string[]> = {
  'Home Services': [
    'House Cleaning',
    'Deep Cleaning',
    'Bathroom Cleaning',
    'Kitchen Cleaning',
    'Organizing Home',
    'Sofa Cleaning',
    'Carpet Cleaning',
    // +20 new types to make services visible in Browse Services
    'Window Cleaning',
    'Wardrobe Cleaning',
    'Pest Control',
    'Water Tank Cleaning',
    'Carpet Shampooing',
    'Upholstery Cleaning',
    'Oven Cleaning'
  ],
  Gardening: [
    'Planting Trees',
    'Tree Maintenance',
    'Lawn Care',
    'Watering Plants',
    'Indoor Plant Care',
    'Garden Cleanup',
    'Tree Pruning',
    'Seasonal Planting'
  ],
  'Repair Services': [
    'Plumbing',
    'Electrician',
    'AC Repair',
    'Laptop Repair',
    'Mobile Repair',
    'Refrigerator Repair',
    'Washing Machine Repair',
    'Microwave Repair',
    'TV Repair',
    'Fan Repair'
  ],
  Beauty: [
    'Makeup Artist',
    'Haircut',
    'Spa',
    'Massage',
    'Facial',
    'Bridal Makeup'
  ],
  Events: [
    'Photography',
    'Videography',
    'Catering',
    'Decoration',
    'Wedding Planning'
  ],
  Fitness: ['Personal Trainer', 'Yoga Trainer', 'Diet Consultation'],
  Education: ['Coding Tutor', 'Spoken English', 'Home Tuition', 'Math Tutor', 'Science Tutor'],
  'Pet Services': ['Pet Grooming', 'Pet Walking', 'Pet Boarding'],
  Delivery: ['Packers & Movers', 'Parcel Delivery', 'Document Delivery']
};


export const SERVICE_TYPES = Object.values(SERVICE_CATEGORIES).reduce<string[]>(
  (all, group) => [...all, ...group],
  []
);

export interface Subscription {
  id: string;
  customerId: string;
  serviceId: string;
  providerId: string;
  plan: 'daily' | 'weekly' | 'monthly';
  price: number;
  status: 'active' | 'pending' | 'expired';
  startDate: string;
  endDate: string;
  serviceName: string;
  providerName: string;
}

export interface InstantBooking {
  id: string;
  customerId: string;
  customerName: string;
  serviceType: string;
  description: string;
  image?: string;
  voiceNote?: string;
  status: 'pending' | 'accepted' | 'completed' | 'rejected';
  createdAt: string;
  providerId?: string;
  providerName?: string;
  price?: number;
  quote?: number;
  feedback?: 'thumbs_up' | 'thumbs_down' | null;
  feedbackMessage?: string;
}

export interface Payment {
  id: string;
  userId: string;
  providerId: string;
  amount: number;
  type: 'subscription' | 'instant';
  status: 'success' | 'failed' | 'pending';
  date: string;
  subscriptionId?: string;
  bookingId?: string;
}

// Initialize mock data
export const initializeMockData = () => {
  if (!localStorage.getItem('users')) {
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@customer.com',
        mobile: '1234567890',
        role: 'customer',
        address: '123 Main St, New York'
      },
      {
        id: '2',
        name: 'Mike Smith',
        email: 'mike@provider.com',
        mobile: '9876543210',
        role: 'provider',
        serviceType: 'Plumber',
        serviceArea: 'New York',
        status: 'active',
        rating: 4.8,
        completedJobs: 156
      },
      {
        id: '3',
        name: 'Sarah Johnson',
        email: 'sarah@provider.com',
        mobile: '5551234567',
        role: 'provider',
        serviceType: 'Electrician',
        serviceArea: 'Brooklyn',
        status: 'active',
        rating: 4.9,
        completedJobs: 203
      },
      {
        id: '4',
        name: 'Robert Brown',
        email: 'robert@provider.com',
        mobile: '5559876543',
        role: 'provider',
        serviceType: 'Carpenter',
        serviceArea: 'Manhattan',
        status: 'active',
        rating: 4.7,
        completedJobs: 89
      }
    ];
    localStorage.setItem('users', JSON.stringify(mockUsers));
  }

  // Always regenerate services to ensure we have 15 services × 17 providers = 255 services
  const mockServices = generateMockServices();
  localStorage.setItem('services', JSON.stringify(mockServices));

  if (!localStorage.getItem('subscriptions')) {
    localStorage.setItem('subscriptions', JSON.stringify([]));
  }

  if (!localStorage.getItem('instantBookings')) {
    localStorage.setItem('instantBookings', JSON.stringify([]));
  }

  if (!localStorage.getItem('payments')) {
    localStorage.setItem('payments', JSON.stringify([]));
  }
};

// User management
export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

export const addUser = (user: User) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

export const getUserByEmail = (email: string): User | null => {
  const users = getUsers();
  return users.find(u => u.email === email) || null;
};

export const updateUser = (userId: string, updates: Partial<User>) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem('users', JSON.stringify(users));
  }
};

// Service management
export const getServices = (): Service[] => {
  return JSON.parse(localStorage.getItem('services') || '[]');
};

export const getServiceById = (id: string): Service | null => {
  const services = getServices();
  return services.find(s => s.id === id) || null;
};

export const getServicesByProvider = (providerId: string): Service[] => {
  const services = getServices();
  return services.filter(s => s.providerId === providerId);
};

// Subscription management
export const getSubscriptions = (): Subscription[] => {
  return JSON.parse(localStorage.getItem('subscriptions') || '[]');
};

export const addSubscription = (subscription: Subscription) => {
  const subscriptions = getSubscriptions();
  subscriptions.push(subscription);
  localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
};

export const getCustomerSubscriptions = (customerId: string): Subscription[] => {
  const subscriptions = getSubscriptions();
  return subscriptions.filter(s => s.customerId === customerId);
};

export const getProviderSubscriptions = (providerId: string): Subscription[] => {
  const subscriptions = getSubscriptions();
  return subscriptions.filter(s => s.providerId === providerId);
};

export const updateSubscription = (id: string, updates: Partial<Subscription>) => {
  const subscriptions = getSubscriptions();
  const index = subscriptions.findIndex(s => s.id === id);
  if (index !== -1) {
    subscriptions[index] = { ...subscriptions[index], ...updates };
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
  }
};

// Instant booking management
export const getInstantBookings = (): InstantBooking[] => {
  return JSON.parse(localStorage.getItem('instantBookings') || '[]');
};

export const addInstantBooking = (booking: InstantBooking) => {
  const bookings = getInstantBookings();
  bookings.push(booking);
  localStorage.setItem('instantBookings', JSON.stringify(bookings));
};

export const getCustomerBookings = (customerId: string): InstantBooking[] => {
  const bookings = getInstantBookings();
  return bookings.filter(b => b.customerId === customerId);
};

export const getProviderBookings = (providerId: string): InstantBooking[] => {
  const bookings = getInstantBookings();
  return bookings.filter(b => b.providerId === providerId || b.status === 'pending');
};

export const updateBooking = (id: string, updates: Partial<InstantBooking>) => {
  const bookings = getInstantBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings[index] = { ...bookings[index], ...updates };
    localStorage.setItem('instantBookings', JSON.stringify(bookings));
  }
};

// Payment management
export const addPayment = (payment: Payment) => {
  const payments = JSON.parse(localStorage.getItem('payments') || '[]');
  payments.push(payment);
  localStorage.setItem('payments', JSON.stringify(payments));
};

export const getPayments = (): Payment[] => {
  return JSON.parse(localStorage.getItem('payments') || '[]');
};

export const getUserPayments = (userId: string): Payment[] => {
  const payments = getPayments();
  return payments.filter(p => p.userId === userId);
};

export const getProviderPayments = (providerId: string): Payment[] => {
  const payments = getPayments();
  return payments.filter(p => p.providerId === providerId);
};

export const getProviderServices = (providerId: string): Service[] => {
  const services = getServices();
  return services.filter(s => s.providerId === providerId);
};

const PROVIDER_IMAGES = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500',
  'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=500',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500'
];

const categoryDescriptions: Record<string, string> = {
  'House Cleaning': 'A complete house cleaning service with dusting, vacuuming, and sanitizing for busy households.',
  'Deep Cleaning': 'A premium deep cleaning package for kitchens, bathrooms, and full homes.',
  'Bathroom Cleaning': 'Professional bathroom cleaning including grout, fixtures, and shower polishing.',
  'Kitchen Cleaning': 'Kitchen cleaning service with appliance care, countertop polishing, and decluttering.',
  'Organizing Home': 'Home organization service that creates efficient storage and tidy living spaces.',
  'Sofa Cleaning': 'Sofa and upholstery cleaning with stain treatment and odor removal.',
  'Carpet Cleaning': 'Professional carpet cleaning service for stains, odor control, and deep sanitization.',
  'Planting Trees': 'Tree planting and landscaping service for new gardens and community spaces.',
  'Tree Maintenance': 'Tree pruning, trimming, and health maintenance by trained gardeners.',
  'Lawn Care': 'Lawn mowing, edging, and seasonal care for a lush green yard.',
  'Watering Plants': 'Plant watering and maintenance service for indoor and outdoor gardens.',
  'Indoor Plant Care': 'Indoor plant care and pest-free maintenance for homes and offices.',
  'Plumbing': 'Fast plumbing repairs, fixture installation, and emergency leak support.',
  'Electrician': 'Licensed electrician services for repairs, wiring, and safety checks.',
  'AC Repair': 'Air conditioning repair and maintenance service for home comfort.',
  'Laptop Repair': 'Laptop repair service for hardware, software, and screen replacements.',
  'Mobile Repair': 'Mobile repair service for batteries, screens, charging issues, and diagnostics.',
  'Makeup Artist': 'Professional makeup services for events, weddings, and photo sessions.',
  'Haircut': 'Salon-quality haircut and styling service with modern looks.',
  'Spa': 'Wellness spa treatments, facials, and massage packages for full relaxation.',
  'Massage': 'Therapeutic massage for pain relief, relaxation, and stress reduction.',
  'Photography': 'Event and portrait photography with editing and creative direction.',
  'Videography': 'Videography services for weddings, corporate events, and content creation.',
  'Catering': 'Customized catering service for small events, corporate meetings, and celebrations.',
  'Decoration': 'Event decoration service for weddings, parties, and themed gatherings.',
  'Personal Trainer': 'Personal training programs focused on strength, fitness, and wellness.',
  'Yoga Trainer': 'Yoga training for flexibility, strength, and mindful movement.',
  'Coding Tutor': 'Coding tutor sessions for beginners and exam preparation.',
  'Spoken English': 'Spoken English coaching for confidence and fluency.',
  'Home Tuition': 'Home tuition service for school subjects and exam readiness.',
  'Pet Grooming': 'Pet grooming service with baths, trimming, and styling.',
  'Pet Walking': 'Pet walking service for daily exercise and care.',
  'Packers & Movers': 'Local packing and moving service for stress-free relocations.',
  'Parcel Delivery': 'Fast parcel delivery and courier service for local shipments.'
};

const availabilityOptions = ['Available now', 'Today', 'Tomorrow', 'Next 3 days', 'Weekdays only'];
const experienceLevels = [1, 2, 3, 4, 5, 7, 10, 12, 15];
const tagsPool = ['trusted', 'verified', 'fast', 'affordable', 'experienced', 'local', 'premium', 'eco-friendly', '24/7', 'same-day'];
const bookingDurations = ['30 min', '45 min', '1 hr', '1.5 hr', '2 hrs', '2.5 hrs'];

const SERVICE_IMAGE_QUERIES: Record<string, string> = {
  'House Cleaning': 'house cleaning',
  'Deep Cleaning': 'deep cleaning',
  'Bathroom Cleaning': 'bathroom cleaning',
  'Kitchen Cleaning': 'kitchen cleaning',
  'Organizing Home': 'home organization',
  'Sofa Cleaning': 'sofa cleaning',
  'Carpet Cleaning': 'carpet cleaning',
  'Planting Trees': 'tree planting',
  'Tree Maintenance': 'tree maintenance',
  'Lawn Care': 'lawn care',
  'Watering Plants': 'watering plants',
  'Indoor Plant Care': 'indoor plants',
  'Plumbing': 'plumbing repair',
  'Electrician': 'electrician',
  'AC Repair': 'air conditioner repair',
  'Laptop Repair': 'laptop repair',
  'Mobile Repair': 'mobile repair',
  'Makeup Artist': 'makeup artist',
  'Haircut': 'haircut',
  'Spa': 'spa treatment',
  'Massage': 'massage therapy',
  'Photography': 'photography service',
  'Videography': 'videography',
  'Catering': 'catering service',
  'Decoration': 'event decoration',
  'Personal Trainer': 'personal trainer',
  'Yoga Trainer': 'yoga training',
  'Coding Tutor': 'coding tutor',
  'Spoken English': 'spoken english tutor',
  'Home Tuition': 'home tutor',
  'Pet Grooming': 'pet grooming',
  'Pet Walking': 'pet walking',
  'Packers & Movers': 'movers and packers',
  'Parcel Delivery': 'parcel delivery'
};

const getServiceImageUrl = (query: string) => {
  return `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}`;
};

const generateMockServices = (): Service[] => {
  const services: Service[] = [];
  const locations = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Tiruppur', 'Erode', 'Vellore', 'Tuticorin', 'Tirunelveli', 'Dindigul', 'Thanjavur', 'Nagercoil', 'Kanchipuram', 'Karur', 'Cuddalore', 'Pollachi', 'Hosur', 'Neyveli', 'Chengalpattu'];
  const providerNames = ['Aakash Patel', 'Neha Reddy', 'Sanjay Mehta', 'Priya Sharma', 'Rohit Khan', 'Anita Verma', 'Vikram Joshi', 'Seema Nair', 'Karan Singh', 'Deepa Rao'];

  let serviceId = 1;
  let providerId = 1;

  for (const [category, subcategories] of Object.entries(SERVICE_CATEGORIES)) {
    for (const subcategory of subcategories) {
      for (let i = 0; i < 10; i++) {
        const providerName = providerNames[Math.floor(Math.random() * providerNames.length)];
        const providerImage = PROVIDER_IMAGES[providerId % PROVIDER_IMAGES.length];
        const location = locations[Math.floor(Math.random() * locations.length)];
        const rating = Number((4.2 + Math.random() * 0.8).toFixed(1));
        const reviews = Math.floor(Math.random() * 220) + 15;
        const bookingCount = Math.floor(Math.random() * 320) + 10;
        const price = Math.floor(299 + Math.random() * 4500);
        const experience = experienceLevels[Math.floor(Math.random() * experienceLevels.length)];
        const availability = availabilityOptions[Math.floor(Math.random() * availabilityOptions.length)];
        const duration = bookingDurations[Math.floor(Math.random() * bookingDurations.length)];
        const tags = Array.from({ length: 3 }, () => tagsPool[Math.floor(Math.random() * tagsPool.length)]);

        services.push({
          id: `s${serviceId}`,
          providerId: `p${providerId}`,
          providerName,
          providerProfileImage: providerImage,
          title: `${subcategory} with ${providerName.split(' ')[0]}`,
          serviceType: subcategory,
          category,
          subcategory,
          description: categoryDescriptions[subcategory] || `Professional ${subcategory} service with trusted local providers.`,
          location,
          rating,
          reviews,
          price,
          monthlyPrice: price,
          quarterlyPrice: Math.round(price * 3 * 0.92),
          annualPrice: Math.round(price * 12 * 0.78),
          image: getServiceImageUrl(SERVICE_IMAGE_QUERIES[subcategory] || category || subcategory),
          experience,
          availability,
          tags: [...new Set(tags)],
          bookingCount,
          estimatedDuration: duration,
          customerReviews: Array.from({ length: Math.floor(Math.random() * 5) + 3 }, (_, index) => ({
            customerName: `Customer ${index + 1}`,
            rating: Math.floor(Math.random() * 2) + 4,
            comment: ['Excellent service!', 'Very professional and punctual.', 'Highly recommend this provider.', 'Amazing quality and value.'][Math.floor(Math.random() * 4)],
            date: `${Math.floor(Math.random() * 12) + 1}/${Math.floor(Math.random() * 28) + 1}/2024`
          }))
        });

        serviceId += 1;
        providerId += 1;
      }
    }
  }

  return services;
};
