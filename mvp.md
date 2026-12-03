# CampusFind — MVP Scope

## 1. Product summary
CampusFind is a campus-focused mobile app that helps students and university staff report, discover, and recover belongings misplaced on campus.

## 2. Problem
Lost items such as ID cards, notebooks, keys, water bottles, and bags are often reported informally through class groups or word of mouth. These reports are easy to miss, difficult to search, and may not reach the person who found the item.

## 3. Target users
- Students
- Teachers
- University or campus staff

For the first version, all users have the same basic app permissions.

## 4. MVP goals
- Make it quick to publish a lost-item or found-item report.
- Let users browse and search reports.
- Give users a safe way to contact the person who posted a report.

## 5. Core features

### A. Authentication
- Sign up and log in with email and password.
- Log out.
- Keep users signed in between app sessions.

### B. Create a report
- Choose report type: **Lost** or **Found**.
- Enter item name, description, category, and campus location.
- Add the date the item was lost or found.
- Attach an optional photo.
- Save the report with the current user's ID and posting date.

### C. Browse and search
- View recent Lost and Found reports.
- Switch between Lost and Found.
- Search by item name or keywords.
- Filter by category and campus location.
- Open a report to see its full details.

### D. Contact the poster
- Show the poster's in-app contact option or email address, based on the privacy choice they provide.
- Do not display private contact details publicly by default. For a semester MVP, a clearly labelled email contact option is sufficient.

### E. Mark an item as resolved
- The report owner can change its status to **Resolved**.
- Resolved reports remain hidden from the default active-results feed, with an optional filter to view them.

## 6. Main screens
1. Splash
2. Login
3. Sign up
4. Home / Recent reports
5. Lost reports
6. Found reports
7. Search and filters
8. Report details
9. Add report
10. My reports
11. Edit report
12. Profile / Settings

## 7. Out of scope for the first version
- In-app chat and push notifications
- AI image matching
- Maps and live location tracking
- Payments
- Multiple campuses or institution integrations
- Admin dashboard and identity verification

## 8. MVP success criteria
- A user can create an account and log in.
- A user can post a Lost or Found report with required details.
- Reports appear in the correct feed.
- Search and filters return relevant reports.
- The report owner can mark a report as resolved.
- A user can find the poster's approved contact method.

## 9. Assumptions
- Initial release targets Android phones; Flutter keeps the codebase adaptable to iOS.
- The app is initially for one campus.
- Firebase is used for authentication, database, and image storage.
- Campus locations and categories are selected from simple predefined lists.
