- [x] Investigated Browse Services page and backend `/api/services` filtering/search params.
- [x] Updated `backend/seed_services.py` to seed exactly 30 subcategories, each with 5 providers (150 services total), matching frontend category/subcategory strings.
- [x] Expand to add 20 more service types (subcategories) to create +100 services (20 types * 5 providers each).
- [x] Update `src/app/utils/mockData.ts` to add the same 20 new subcategories under existing categories.
- [x] Update `backend/seed_services.py` `SELECTED_SUBCATEGORIES` to include those new 20 subcategories.
- [x] Ensure seeded providers remain 5 per subcategory.
- [ ] Run backend seed/restart and verify `customer/browse-services` filters show the new service types.


