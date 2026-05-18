import random
from faker import Faker
from backend.models import Service

fake = Faker()

# NOTE: Frontend filters are driven by src/app/utils/mockData.ts.
# To ensure the Browse Services page shows 30 different service types
# (subcategories) and filtering works, keep the category/subcategory names
# in sync with the frontend's SERVICE_CATEGORIES.

SERVICE_CATEGORIES = {
    'Home Services': [
        'House Cleaning',
        'Deep Cleaning',
        'Bathroom Cleaning',
        'Kitchen Cleaning',
        'Organizing Home',
        'Sofa Cleaning',
        'Carpet Cleaning'
    ],
    'Gardening': [
        'Planting Trees',
        'Tree Maintenance',
        'Lawn Care',
        'Watering Plants',
        'Indoor Plant Care'
    ],
    'Repair Services': [
        'Plumbing',
        'Electrician',
        'AC Repair',
        'Laptop Repair',
        'Mobile Repair'
    ],
    'Beauty': [
        'Makeup Artist',
        'Haircut',
        'Spa',
        'Massage'
    ],
    'Events': [
        'Photography',
        'Videography',
        'Catering',
        'Decoration'
    ],
    'Fitness': [
        'Personal Trainer',
        'Yoga Trainer'
    ],
    'Education': [
        'Coding Tutor',
        'Spoken English',
        'Home Tuition'
    ],
    'Pet Services': [
        'Pet Grooming',
        'Pet Walking'
    ],
    'Delivery': [
        'Packers & Movers',
        'Parcel Delivery'
    ]
}

# Use exactly 30 service types (subcategories) so the Browse Services page shows
# 30 different types, each with 5 service providers.
# All strings must match frontend filters (src/app/utils/mockData.ts).
SELECTED_SUBCATEGORIES: list[tuple[str, str]] = [
    # Home Services (10)
    ('Home Services', 'House Cleaning'),
    ('Home Services', 'Deep Cleaning'),
    ('Home Services', 'Bathroom Cleaning'),
    ('Home Services', 'Kitchen Cleaning'),
    ('Home Services', 'Organizing Home'),
    ('Home Services', 'Sofa Cleaning'),
    ('Home Services', 'Carpet Cleaning'),
    ('Home Services', 'Window Cleaning'),
    ('Home Services', 'Wardrobe Cleaning'),
    ('Home Services', 'Pest Control'),

# Gardening (8)
    ('Gardening', 'Planting Trees'),
    ('Gardening', 'Tree Maintenance'),
    ('Gardening', 'Lawn Care'),
    ('Gardening', 'Watering Plants'),
    ('Gardening', 'Indoor Plant Care'),
    ('Gardening', 'Garden Cleanup'),
    ('Gardening', 'Tree Pruning'),
    ('Gardening', 'Seasonal Planting'),

    # Repair Services (9)
    ('Repair Services', 'Plumbing'),
    ('Repair Services', 'Electrician'),
    ('Repair Services', 'AC Repair'),
    ('Repair Services', 'Laptop Repair'),
    ('Repair Services', 'Mobile Repair'),
    ('Repair Services', 'Refrigerator Repair'),
    ('Repair Services', 'Washing Machine Repair'),
    ('Repair Services', 'TV Repair'),
    ('Repair Services', 'Fan Repair'),

    # Beauty (5)
    ('Beauty', 'Makeup Artist'),
    ('Beauty', 'Haircut'),
    ('Beauty', 'Spa'),
    ('Beauty', 'Massage'),
    ('Beauty', 'Facial'),

    # Events (3)
    ('Events', 'Photography'),
    ('Events', 'Videography'),
    ('Events', 'Decoration'),

    # Fitness (2)
    ('Fitness', 'Personal Trainer'),
    ('Fitness', 'Yoga Trainer'),

    # Education (3)
    ('Education', 'Coding Tutor'),
    ('Education', 'Spoken English'),
    ('Education', 'Home Tuition'),

    # Pet Services (2)
    ('Pet Services', 'Pet Grooming'),
    ('Pet Services', 'Pet Walking'),

    # Delivery (3)
    ('Delivery', 'Packers & Movers'),
    ('Delivery', 'Parcel Delivery'),
    ('Delivery', 'Document Delivery'),

    # Extra Home Services (3)
    ('Home Services', 'Water Tank Cleaning'),
    ('Home Services', 'Carpet Shampooing'),
    ('Home Services', 'Oven Cleaning')
]

# Original requirement was 30 types; user requested +15 more real-life types.
# Frontend supports more subcategories, so we now seed 45 total.
# (If the list changes, this assertion must match.)
if len(SELECTED_SUBCATEGORIES) != 48:
    raise RuntimeError(f"Expected 48 subcategories, got {len(SELECTED_SUBCATEGORIES)}")







LOCATIONS = [
    'Coimbatore', 'Chennai', 'Bangalore', 'Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Noida', 'Gurugram',
    'Bengaluru', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Mysore', 'Surat', 'Vizag', 'Madurai'
]


IMAGE_POOL = {
    'Bathroom Cleaning': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    'Kitchen Cleaning': 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800',
    'Bathroom Fittings': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800',
    'Carpet Cleaning': 'https://images.unsplash.com/photo-1598300052055-0332a2bf2e18?w=800',
    'Catering': 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800',
    'Coding Tutor': 'https://images.unsplash.com/photo-1517430816045-df4b7de01c13?w=800',
    'Deep Cleaning': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    'Decoration': 'https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?w=800',
    'Facial': 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800',
    'Furniture Shifting': 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=800',
    'Garden Maintenance': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    'Haircut': 'https://images.unsplash.com/photo-1491864974533-7fbb0d35cb40?w=800',
    'Home Tuition': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
    'Inverter Repair': 'https://images.unsplash.com/photo-1542223616-3ac3f65f7884?w=800',
    'Lawn Mowing': 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800',
    'Makeup Artist': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800',
    'Packers & Movers': 'https://images.unsplash.com/photo-1508873699372-7ae1c8f1e5bf?w=800',
    'Personal Trainer': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
    'Pet Grooming': 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800',
    'Plumbing': 'https://images.unsplash.com/photo-1560448075-c7f9758af4fd?w=800',
    'Spa Therapy': 'https://images.unsplash.com/photo-1507166886122-1cb8875c0b28?w=800',
    'Tap Repair': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    'TV Repair': 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800',
    'Videography': 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800',
    'Wiring': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800',
    'Yoga Trainer': 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800',
    'House Cleaning': 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=800',
    'Sofa Cleaning': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    'Planting Trees': 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800',
    'Tree Maintenance': 'https://images.unsplash.com/photo-1559028615-cd4628902d4a?w=800',
    'Indoor Plant Care': 'https://images.unsplash.com/photo-1524634126442-357e0eac6532?w=800',
    'AC Repair': 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800',
    'Refrigerator Repair': 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800',
    'Washing Machine Repair': 'https://images.unsplash.com/photo-1582735689154-456c336e54d6?w=800',
    'Fan Repair': 'https://images.unsplash.com/photo-1580894894821-5f8a6ab02bfd?w=800',
    'Foam-Jet AC Service': 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800',
    'Pipe Leakage': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    'Drain Cleaning': 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800',
    'Switch Repair': 'https://images.unsplash.com/photo-1581092162562-40038f60a007?w=800',
    'Light Installation': 'https://images.unsplash.com/photo-1599943723463-461590814833?w=800',
    'Spoken English': 'https://images.unsplash.com/photo-1516321318423-f06f70674e90?w=800',
    'Photography': 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800',
    'Spa': 'https://images.unsplash.com/photo-1515562141207-5dca89f48261?w=800',
    'Massage': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
    'Bridal Makeup': 'https://images.unsplash.com/photo-1487412947fefcd43a66e33d35438e46e9382e843?w=800',
    'Diet Consultation': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    'Pet Walking': 'https://images.unsplash.com/photo-1633722715463-d30628cbc4c1?w=800',
    'Parcel Delivery': 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800'
}

PROVIDER_IMAGES = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200',
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    'https://images.unsplash.com/photo-1507027957411-b3564c78ff68?w=200',
    'https://images.unsplash.com/photo-1516321318423-f06f70674e90?w=200',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200',
    'https://images.unsplash.com/photo-1507571957999-a16dac56bc60?w=200',
    'https://images.unsplash.com/photo-1534308983496-4d93bc592d34?w=200'
]

AVAILABILITY_OPTIONS = ['Available now', 'Today', 'Tomorrow', 'Next 3 days', 'Weekdays only']
DURATIONS = ['30 min', '45 min', '1 hr', '1.5 hr', '2 hrs', '2.5 hrs']
REVIEWS = [
    'Excellent service!', 'Very professional and punctual.', 'Highly recommend this provider.',
    'Amazing quality and value.', 'The team was friendly and efficient.',
    'Exceptional customer service and attention to detail.',
    'I will hire again.', 'Quick response and great workmanship.'
]
TAGS = ['trusted', 'verified', 'fast', 'affordable', 'experienced', 'local', 'premium', 'eco-friendly', '24/7', 'same-day']
EXPERIENCE_LEVELS = [1, 2, 3, 4, 5, 7, 10, 12, 15]

PROVIDERS = [
    {'id': 'p-001', 'name': 'UrbanFix Solutions', 'image': PROVIDER_IMAGES[0]},
    {'id': 'p-002', 'name': 'HomeCare Pro', 'image': PROVIDER_IMAGES[1]},
    {'id': 'p-003', 'name': 'QuickServe Experts', 'image': PROVIDER_IMAGES[2]},
    {'id': 'p-004', 'name': 'Elite Services Co.', 'image': PROVIDER_IMAGES[3]},
    {'id': 'p-005', 'name': 'Smart Helpers', 'image': PROVIDER_IMAGES[4]},
    {'id': 'p-006', 'name': 'Pro Assist Team', 'image': PROVIDER_IMAGES[5]},
    {'id': 'p-007', 'name': 'Daily Assist Hub', 'image': PROVIDER_IMAGES[6]},
    {'id': 'p-008', 'name': 'PremiumCare Services', 'image': PROVIDER_IMAGES[7]},
    {'id': 'p-009', 'name': 'TechMasters Pro', 'image': PROVIDER_IMAGES[8]},
    {'id': 'p-010', 'name': 'Quality Experts LLC', 'image': PROVIDER_IMAGES[9]},
    {'id': 'p-011', 'name': 'Trusted Professionals', 'image': PROVIDER_IMAGES[10]},
    {'id': 'p-012', 'name': 'Express Services Group', 'image': PROVIDER_IMAGES[11]},
    {'id': 'p-013', 'name': 'Premium Solutions Inc', 'image': PROVIDER_IMAGES[12]},
    {'id': 'p-014', 'name': 'Master Craftsmen', 'image': PROVIDER_IMAGES[13]},
]

DESCRIPTION_OVERRIDES = {
    'Bathroom Cleaning': 'Expert bathroom cleaning with mold removal, tile scrubbing, and fixture polishing.',
    'Carpet Cleaning': 'Carpet cleaning service for pet owners and busy homes, using safe, high-quality detergents.',
    'Catering': 'Full-service catering for events with customized menus and setup.',
    'Coding Tutor': 'Personalized coding lessons for beginners and advanced learners.',
    'Deep Cleaning': 'Premium deep-cleaning package for kitchens, bathrooms, and living spaces. Ideal for move-ins and seasonal refreshes.',
    'Decoration': 'Event decoration service for weddings, parties, and corporate events.',
    'Facial': 'Facial treatments for glowing, refreshed skin.',
    'Furniture Shifting': 'Furniture shifting service for careful loading and delivery.',
    'Garden Maintenance': 'Garden maintenance service for seasonal pruning and lawn care.',
    'Haircut': 'Haircut and styling from professional salon specialists.',
    'Home Tuition': 'Home tuition for academic tutoring and exam preparation.',
    'Inverter Repair': 'Inverter service for battery checks, wiring, and power optimization.',
    'Kitchen Cleaning': 'Kitchen deep clean including appliances, countertops, cabinets, and floor care.',
    'Lawn Mowing': 'Garden and lawn mowing service with edging and cleanup.',
    'Makeup Artist': 'Makeup services for weddings, events, and photo shoots.',
    'Packers & Movers': 'Packing and moving service for local household relocations.',
    'Personal Trainer': 'Personal training sessions tailored to your fitness goals.',
    'Pet Grooming': 'Professional pet grooming with baths, trimming, and styling.',
    'Plumbing': 'Residential plumbing repairs, installations, and emergency response for leaks and clogs.',
    'Spa Therapy': 'Relaxing spa therapy with massages, facials, and wellness care.',
    'Tap Repair': 'Tap repair, leak detection, and spill-free plumbing solutions.',
    'TV Repair': 'TV repair service for screen, audio, and power issues.',
    'Videography': 'Video production service for events, product shoots, and corporate stories.',
    'Wiring': 'Electrical wiring and safety upgrades for homes and small businesses.',
    'Yoga Trainer': 'Yoga training for strength, mobility, and relaxation.'
}


def build_tags(category: str, subcategory: str) -> list[str]:
    base_tags = {subcategory.lower(), category.lower(), 'professional', 'trusted'}
    return list(base_tags.union(random.sample(TAGS, 2)))


def generate_service_payload(category: str, subcategory: str, provider: dict) -> dict:
    location = random.choice(LOCATIONS)
    experience = random.choice(EXPERIENCE_LEVELS)
    rating = round(random.uniform(4.0, 5.0), 1)
    reviews = random.randint(50, 800)
    booking_count = random.randint(120, 5200)
    # User request: set provider service price range to ₹500–₹1600
    price = random.randint(500, 1600)



    duration = random.choice(DURATIONS)
    availability = random.choice(AVAILABILITY_OPTIONS)
    title = f"{subcategory} Service by {provider['name'].split()[0]}"
    description = DESCRIPTION_OVERRIDES.get(subcategory) or fake.paragraph(nb_sentences=4)
    description = f"{description} {fake.sentence(nb_words=10)}"
    # generate some customer reviews
    review_count = random.choices([0,1,2,3,4,5], weights=[20,20,20,15,15,10])[0]
    customer_reviews = []
    for _ in range(review_count):
        name = fake.first_name() + ' ' + fake.last_name()
        rating_r = random.choice([3,4,5])
        comment = random.choice(REVIEWS) + ' ' + fake.sentence(nb_words=8)
        date = fake.date_between(start_date='-1y', end_date='today').isoformat()
        customer_reviews.append({'customer_name': name, 'rating': rating_r, 'comment': comment, 'date': date})

    return {
        'title': title,
        'category': category,
        'subcategory': subcategory,
        'serviceType': subcategory,
        'provider_name': provider['name'],
        'provider_id': provider['id'],
        'provider_profile_image': provider['image'],
        'image': IMAGE_POOL.get(subcategory, fake.image_url(width=800, height=600)),
        'description': description,
        'rating': rating,
        'reviews': reviews,
        'price': float(price),
        'experience': experience,
        'location': location,
        'availability': availability,
        'tags': build_tags(category, subcategory),
        'booking_count': booking_count,
        'estimated_duration': duration,
        'customer_reviews': customer_reviews
    }


def generate_services(services_per_subcategory: int = 5) -> list[dict]:
    """Generate services for selected subcategories.

    Requirement (task):
    - each subcategory should have services available from 5 distinct providers
    - keep frontend filters working via compatible category/subcategory strings
    """
    services: list[dict] = []

    # Always use exactly 5 providers per subcategory.
    provider_pool = PROVIDERS[:5]

    for category, subcategory in SELECTED_SUBCATEGORIES:
        for provider in provider_pool:
            services.append(generate_service_payload(category, subcategory, provider))

    expected = len(SELECTED_SUBCATEGORIES) * 5
    if len(services) != expected:
        raise RuntimeError(f"Generated {len(services)} services, expected {expected}")

    return services




def seed_services(services_per_subcategory: int = 6, clear_existing: bool = True) -> None:
    print('Seeding services collection with realistic marketplace data...')
    if clear_existing:
        Service.collection.delete_many({})
        print('Cleared existing services.')

    # services_per_subcategory is kept for backward-compatibility, but for this task
    # we must always seed 5 providers per subcategory (one per provider).
    services = generate_services()

    created = 0
    for service in services:
        try:
            Service.create(service)
            created += 1
        except Exception as exc:
            print(f"Failed to create {service['title']}: {exc}")

    print(f'Successfully seeded {created} services.')


if __name__ == '__main__':
    seed_services()