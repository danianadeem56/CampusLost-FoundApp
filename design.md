# CampusFind — UI / UX Design

## 1. Design direction
A clean, friendly, trustworthy campus utility. Keep screens simple so users can post or search for an item in a few steps.

## 2. Brand identity
- **App name:** CampusFind
- **Tagline:** Lost something? Find it on campus.
- **Personality:** Helpful, clear, calm, and reliable.
- **Logo concept:** A simple location pin combined with a magnifying glass or small found-item symbol.

## 3. Brand colors

| Color | Hex | Usage |
|---|---|---|
| Primary navy | `#243B53` | App bar, main text, primary brand |
| Teal | `#2A9D8F` | Primary actions, active states |
| Soft mint | `#E8F5F2` | Light backgrounds and cards |
| Warm amber | `#F4A261` | Attention accents and Lost labels |
| Found green | `#3A9D75` | Found labels and success states |
| Background | `#F7F9FC` | Main screen background |
| White | `#FFFFFF` | Cards and input backgrounds |
| Secondary text | `#627D98` | Hints and supporting text |
| Error | `#D64545` | Validation and error messages |

Use color with text labels and icons; do not rely on color alone to communicate Lost, Found, or Resolved status.

## 4. Typography
- **Font family:** Poppins
- Use Poppins SemiBold for screen titles and card headings.
- Use Poppins Medium for buttons and labels.
- Use Poppins Regular for body text and descriptions.
- Suggested sizes: screen title 22–24sp, section title 18sp, body 14–16sp, helper text 12sp.
- Keep text contrast readable and allow long item descriptions to wrap.

## 5. UI components
- Rounded report cards with a small item image or placeholder.
- Clear Lost / Found label on every report card.
- Search bar near the top of the home screen.
- Category and location filter chips.
- Large, easy-to-find `+ Report Item` action.
- Consistent form labels, validation messages, and loading indicators.
- Empty states that explain how to create the first report.

## 6. Full screen flow

```text
Splash Screen
    |
    v
Check Authentication
    |----------------------|
    |                      |
 Logged out             Logged in
    |                      |
    v                      v
 Login / Sign Up       Home Screen
                           |
          |----------------|------------------|
          |                |                  |
          v                v                  v
      Lost Feed        Found Feed         My Reports
          |                |                  |
          v                v                  v
     Report Details   Report Details     My Report Details
          |                |                  |
          v                v                  v
   Contact Poster     Contact Poster     Edit / Resolve
          |
          v
      Home Screen

Home Screen
    |
    |---- Search + Filters
    |
    |---- + Report Item
              |
              v
        Choose Lost / Found
              |
              v
         Report Form
              |
              v
        Preview / Submit
              |
              v
        Report Published
              |
              v
          Home Screen

Home Screen
    |
    v
  Profile / Settings
    |
    v
  Log Out
```

## 7. Screen descriptions

### Splash
- CampusFind logo and tagline.
- Check login state and route to Login or Home.

### Login
- Email and password fields.
- Login button.
- Link to Sign Up.
- Validation and Firebase error messages.

### Sign Up
- Name, email, password, and optional campus role.
- Create Account button.
- Link back to Login.

### Home
- Greeting and search field.
- Lost / Found tabs or clear category buttons.
- Recent active reports.
- `+ Report Item` action.
- Profile shortcut.

### Lost / Found feed
- Report cards with item name, photo, location, date, and status.
- Search and filters.
- Tap a card to open details.

### Report details
- Large item photo if available.
- Type and status labels.
- Item name, description, category, location, and date.
- Contact option supplied by the poster.
- Owner-only Edit and Mark Resolved actions.

### Add report
- Select Lost or Found.
- Item name, description, category, location, and date.
- Optional image picker.
- Submit button with required-field validation.

### My Reports
- Reports created by the signed-in user.
- Active and Resolved sections or filter.
- Open a report to edit or resolve it.

### Profile / Settings
- User name and email.
- Optional role.
- Log out.

## 8. Accessibility and usability
- Use readable text sizes and strong contrast.
- Give every icon button a text label or accessible tooltip.
- Keep touch targets comfortably large.
- Show form errors beside the relevant field.
- Support scrolling on smaller phones.
- Provide loading, empty, offline/error, and success states.
