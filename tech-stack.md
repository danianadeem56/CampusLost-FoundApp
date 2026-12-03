# CampusFind — Technical Stack

## 1. Recommended stack

| Layer | Technology | Purpose |
|---|---|---|
| Mobile app | Flutter | Android-first cross-platform UI |
| Language | Dart | App development |
| Authentication | Firebase Authentication | Email/password sign-up and login |
| Database | Cloud Firestore | Users and lost/found reports |
| Image storage | Firebase Storage | Optional item photos |
| State management | Provider | Simple app-wide state for a beginner-friendly MVP |
| Navigation | Flutter Navigator | Moving between screens |
| UI font | Poppins | Consistent typography |

## 2. Why this stack?
- Flutter lets the project use one codebase.
- Firebase avoids building and hosting a custom backend.
- Firestore supports real-time data updates and simple queries.
- Firebase Authentication handles common login tasks.
- Provider is sufficient for the expected MVP size.

## 3. Suggested Firestore structure

### `users` collection
Document ID: Firebase Authentication UID

```text
users/{uid}
  name: string
  email: string
  role: string        // student, teacher, or staff
  createdAt: timestamp
```

### `reports` collection
Document ID: automatically generated

```text
reports/{reportId}
  userId: string
  type: string       // lost or found
  itemName: string
  description: string
  category: string
  location: string
  itemDate: timestamp
  imageUrl: string   // optional; empty if no image
  status: string     // active or resolved
  createdAt: timestamp
  updatedAt: timestamp
```

## 4. Suggested Flutter folder structure

```text
lib/
  main.dart
  app.dart
  models/
    report_model.dart
    user_model.dart
  services/
    auth_service.dart
    report_service.dart
    storage_service.dart
  providers/
    auth_provider.dart
    report_provider.dart
  screens/
    splash_screen.dart
    login_screen.dart
    signup_screen.dart
    home_screen.dart
    reports_screen.dart
    report_details_screen.dart
    add_report_screen.dart
    my_reports_screen.dart
    profile_screen.dart
  widgets/
    report_card.dart
    search_field.dart
    filter_chips.dart
    primary_button.dart
  utils/
    app_colors.dart
    app_text_styles.dart
```

## 5. Main data flow
1. User signs in through Firebase Authentication.
2. The app reads the user's profile from `users`.
3. The app fetches active reports from `reports`.
4. When a user submits a report, validate the form and optionally upload its photo to Firebase Storage.
5. Save the report document in Firestore with the authenticated user's UID.
6. Load report details and allow only the owner to edit, delete, or resolve the report.

## 6. Security basics
- Enable Firebase Authentication.
- Require an authenticated user to create a report.
- Store the authenticated UID as `userId`; do not trust a UID typed into a form.
- Firestore rules should allow users to update or delete only their own reports.
- Validate required fields and allowed status/type values in Firestore rules.
- Keep contact details private unless the user explicitly chooses to share them.
- Do not put Firebase service-account keys or other secrets in the Flutter app.

## 7. Practical implementation notes
- Create the Firebase project and connect Flutter using the current FlutterFire setup instructions.
- Add Firestore indexes if Firebase asks for them when combining filters and sorting.
- Start with text-only reports, then add photo upload after the core flow works.
- Test authentication, report ownership, and empty/error states on a physical Android device or emulator.
