# CampusFind — Product Overview

## 1. Product name
**CampusFind**

## 2. One-line description
A simple campus Lost & Found app that helps students and staff reconnect with belongings.

## 3. Vision
Make reporting and finding misplaced campus belongings faster, more organized, and easier to search.

## 4. Problem statement
Campus lost-and-found information is often scattered across messaging groups, notice boards, and personal conversations. People may not know where to report an item or how to search for something that has been found.

## 5. Users and needs

| User | Need |
|---|---|
| Student who lost an item | Post a lost report and search found reports |
| Student who found an item | Post a found report so its owner can identify it |
| Teacher or staff member | Report items and search campus reports |

## 6. Main user stories
- As a user, I want to create an account so that I can publish and manage my reports.
- As a user, I want to post a lost item so that others can help me find it.
- As a user, I want to post a found item so that its owner can contact me.
- As a user, I want to search and filter reports so that I can find relevant items quickly.
- As a report owner, I want to mark a report as resolved when the item is returned.

## 7. Functional requirements
- Users can register, log in, and log out.
- Users can create, view, edit, and delete their own reports.
- Reports contain a type, item name, description, category, campus location, date, status, owner ID, and optional image URL.
- Users can browse active Lost and Found reports.
- Users can search by item name and filter by type, category, and location.
- Users can mark their own reports as Resolved.

## 8. Non-functional requirements
- Simple and consistent mobile interface.
- Clear validation and helpful error messages.
- Images should be compressed before upload where practical.
- Firestore access rules must prevent users from editing other users' reports.
- Avoid exposing personal contact details without the poster's consent.
- Show loading, empty, success, and error states.

## 9. Product boundaries
The first release is a student semester-project MVP for one campus. It is not an official university property-management system and does not verify ownership of an item. Users should arrange item handover in a safe, public campus location.

## 10. Future improvements
- Push notifications for matching keywords.
- In-app messaging with reporting and blocking controls.
- Admin moderation tools.
- Multiple campus support.
- Optional map view using campus-approved locations.
