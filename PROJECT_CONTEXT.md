# PROJECT CONTEXT — OUR LITTLE WORLD

**Project Name:** Our Little World  
**Project Type:** Private Couples Mobile Application  
**Platform Priority:** Android First  
**Development Stack:** React Native, Expo, TypeScript, Supabase  
**Project Status:** Development Environment Ready — Product Context Preparation

---

## 1. Project Overview

Our Little World is a private romantic mobile application designed exclusively for two partners.

The application serves as a shared digital space where both partners can preserve memories, organize future activities, exchange personal messages, communicate privately, and remember meaningful dates.

The main purpose is to create a personal digital world that belongs only to the two people using it.

The application should feel like a romantic digital journal rather than a conventional social media platform.

It must prioritize emotional connection, simplicity, privacy, reliability, and a warm visual experience.

## 2. Product Vision

Create a beautiful and meaningful private space where two people can document their relationship, celebrate their moments, and build memories together.

The application should make everyday interactions feel personal and sentimental.

Every feature must contribute to the experience of maintaining a shared relationship space.

## 3. Target Users

The application is designed for exactly two people:

- Partner 1
- Partner 2

Both partners have equal permissions and access to shared application features.

There are no administrator or regular-user roles inside the application.

The application is not intended for public users, communities, or multiple couples.

## 4. Core Privacy Requirements

Privacy is a fundamental product requirement.

The application must enforce the following rules:

1. Only two predetermined email accounts are allowed to access the application.
2. Public registration must not exist.
3. Any third-party account must be denied access.
4. Both authorized partners have equal permissions.
5. Shared data must remain private to the two authorized accounts.
6. Database access must be protected by Supabase Row Level Security (RLS).
7. Private photos and attachments must use protected Supabase Storage buckets.
8. Sensitive backend credentials, especially the Supabase service-role key, must never be included in the mobile application.
9. Client-side restrictions must never be treated as the only security mechanism.

The two authorized email addresses will be provisioned through a controlled process.

## 5. Product Design Direction

### 5.1 Visual Identity

The application uses the **Romantic Journal** design direction.

The visual experience should communicate:

- Romantic
- Warm
- Sentimental
- Intimate
- Calm
- Elegant
- Personal

Avoid overly corporate, generic dashboard, or social-media-style designs.

### 5.2 Color Palette

| Color | Hex |
|---|---|
| Warm Cream | #F8F1EA |
| Dusty Pink | #EBCFD2 |
| Soft Rose | #C98291 |
| Muted Burgundy | #875968 |
| Soft Beige | #E9DED3 |
| Warm Charcoal | #55464A |

### 5.3 Typography

- Primary font: DM Sans
- Display font: Playfair Display

### 5.4 Interface Principles

- Light Mode only for the MVP.
- Soft rounded components.
- Comfortable spacing.
- Warm cream backgrounds.
- Subtle pink accents.
- Elegant typography.
- Clear visual hierarchy.
- Smooth and restrained animations.
- Consistent iconography.
- Responsive layouts optimized for Android phones.

The application should feel polished without becoming visually crowded.

## 6. Core Features

### 6.1 Home

The Home screen is the central dashboard of the relationship space.

It should provide:

- A personalized welcome section.
- A summary of recent memories.
- Shortcuts to important features.
- Quick access to Love Notes.
- Upcoming Important Days.
- Relevant summaries of shared activities.

Home should feel personal and welcoming rather than like a business dashboard.

### 6.2 Memories

A shared collection of meaningful relationship moments.

Each memory should support:

- Title.
- Story or description.
- Date.
- Multiple photos.

Both partners can create and manage shared memories.

### 6.3 Wishlist

A shared list of things the partners want to experience or accomplish together.

Each item should support:

- Title.
- Description.
- Status: Pending or Completed.
- Relevant creation and completion information.

The interface should make completed wishes feel rewarding and memorable.

### 6.4 Love Notes

A private collection of romantic messages.

Partners can save personal messages that the other partner can read.

The feature should feel like opening a small personal letter rather than browsing ordinary chat messages.

### 6.5 Our Plans

A shared space for planning activities and future experiences.

The feature should support:

- Activity title.
- Description.
- Date and time.
- Relevant planning information.
- Shared activity status.

### 6.6 Private Chat

A private messaging feature for the two authorized partners.

MVP capabilities:

- Simple text messages.
- Photo attachments.
- Message history.
- Realtime message updates.

Explicitly excluded from the initial scope:

- Voice messages.
- Video messages.
- Audio calls.
- Video calls.
- Advanced messaging features.

Keep the chat experience simple, reliable, and private.

### 6.7 Important Days

A shared collection of meaningful dates, including:

- Anniversaries.
- Birthdays.
- Personal milestones.
- Other special occasions.

The feature should support reminders and notifications for upcoming dates.

## 7. Main Navigation

The application uses a custom bottom tab bar implemented with Expo Router.

The five primary navigation tabs are:

1. Home
2. Memories
3. Wishlist
4. Chat
5. Plans

Additional features:

- Love Notes: accessible through Home.
- Important Days: accessible through Home.
- Profile: accessible through a profile icon.
- Settings: accessible through Profile.

The bottom navigation should follow the Romantic Journal visual identity.

Do not use the default Expo starter navigation design.

## 8. Platform and Technology Direction

The application is Android-first.

The agreed technology stack:

- React Native
- Expo
- TypeScript
- Expo Router
- Supabase Authentication
- Supabase PostgreSQL
- Supabase Storage
- Supabase Realtime
- Supabase Edge Functions when required

Additional planned libraries:

- TanStack Query
- React Hook Form
- Zod
- Lucide React Native
- Expo Image Picker
- Expo Image
- Expo Notifications
- Expo SecureStore

Technology choices should remain consistent with the approved architecture unless a genuine technical limitation requires reconsideration.

## 9. MVP Development Philosophy

Development must proceed incrementally.

Do not attempt to implement every feature simultaneously.

Priorities:

1. Establish a clean application foundation.
2. Implement the design system.
3. Implement navigation.
4. Implement authentication and access restrictions.
5. Establish secure Supabase integration.
6. Implement core features incrementally.
7. Test security and functionality.
8. Polish the user experience.

Each implementation stage must be tested before moving forward.

## 10. Important Product Constraints

The following requirements must not be changed without explicit approval:

- Exactly two authorized partners.
- No public registration.
- No third-party access.
- Equal permissions for both partners.
- Android-first development.
- Romantic Journal visual identity.
- Light Mode for MVP.
- Custom bottom tab navigation.
- Private Chat limited to text and photo attachments.
- Supabase-based backend.
- Privacy and security as fundamental requirements.

## 11. Development Collaboration

The project will be implemented with assistance from Claude Web.

The development workflow:

1. Claude receives the approved project documentation.
2. Claude proposes or generates implementation files.
3. The project owner reviews and saves the files in VS Code.
4. The application is tested using Expo Go.
5. Errors and unexpected behavior are reviewed and corrected.
6. Implementation proceeds to the next approved stage.

Claude must not independently redefine approved product requirements.

When a technical decision conflicts with the documented requirements, Claude must explain the conflict and request approval before changing the project direction.

---

**END OF PROJECT CONTEXT**