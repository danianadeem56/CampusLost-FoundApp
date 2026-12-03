# CampusFind — 4-Week Development Plan

## Goal
Build and demonstrate a working Android-first Flutter MVP within 3–4 weeks.

## Week 1 — Setup and core UI
- Confirm the app scope and campus categories/locations.
- Install and configure Flutter and Android emulator/device.
- Create Firebase project and connect the Flutter app.
- Set up folders, theme, Poppins font, and navigation.
- Build Splash, Login, Sign Up, and Home screens.
- Implement Firebase email/password authentication.

**Deliverable:** App launches, users can register and log in, and the main navigation works.

## Week 2 — Reports and database
- Create `Report` model.
- Implement Firestore report create and read operations.
- Build Add Report form for Lost and Found.
- Build Lost and Found feeds.
- Add report detail screen.
- Add validation and loading/error/empty states.

**Deliverable:** Signed-in users can publish reports and browse report details.

## Week 3 — Search, ownership, and polish
- Add search by item name/keywords.
- Add category and location filters.
- Build My Reports screen.
- Add edit, delete, and Mark Resolved actions for report owners.
- Add optional Firebase Storage image upload.
- Configure and test Firestore security rules.

**Deliverable:** Main user journeys work, including searching and managing one's own reports.

## Week 4 — Testing and presentation buffer
- Test sign-up, login, logout, posting, search, filters, and resolving reports.
- Test invalid forms, empty feeds, slow internet, and image upload failures.
- Fix UI issues on different screen sizes.
- Prepare app icon and sample demo data.
- Build a release APK.
- Prepare project report, screenshots, and presentation slides.

**Deliverable:** A tested APK and a clear semester-project demonstration.

## Priority order if time becomes short
1. Authentication
2. Create Lost / Found report
3. Browse report feeds and details
4. Search
5. My Reports and Mark Resolved
6. Image upload
7. Extra polish

If the schedule slips, keep image upload optional and prioritize a stable end-to-end reporting flow.

## Demo scenario
1. Register or log in as Student A.
2. Publish a Found report for a notebook at the library.
3. Log out and log in as Student B.
4. Search for the notebook and open its details.
5. Use the poster's approved contact option.
6. Log back in as Student A and mark the report Resolved.

## Final checklist
- [ ] App runs on an Android device/emulator.
- [ ] Authentication works.
- [ ] Lost and Found reports can be created.
- [ ] Reports display from Firestore.
- [ ] Search and filters work.
- [ ] Users can manage only their own reports.
- [ ] Resolved reports are clearly labelled.
- [ ] Firestore rules are enabled and tested.
- [ ] APK and presentation are ready.
