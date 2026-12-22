# TECHNICAL GUIDE — OUR LITTLE WORLD

**Project:** Our Little World  
**Document Type:** Technical Architecture and Development Guide  
**Primary Platform:** Android  
**Framework:** React Native + Expo  
**Language:** TypeScript  
**Backend:** Supabase  
**Routing:** Expo Router

---

# 1. Technical Overview

Our Little World is a private Android-first mobile application built with React Native, Expo, TypeScript, and Supabase.

The architecture must be:

- Modular.
- Maintainable.
- Secure.
- Scalable enough for future improvements.
- Beginner-friendly to maintain.
- Consistent across all features.

Use a feature-based architecture to keep related code organized.

Do not introduce unnecessary architectural complexity.

# 2. Technology Stack

## 2.1 Core Technologies

| Technology | Responsibility |
|---|---|
| React Native | Mobile UI framework |
| Expo | Development platform and native capabilities |
| TypeScript | Static typing |
| Expo Router | File-based navigation |
| Supabase Auth | User authentication |
| Supabase PostgreSQL | Relational database |
| Supabase Storage | Private photo and attachment storage |
| Supabase Realtime | Realtime chat updates |
| Supabase Edge Functions | Trusted server-side operations when needed |

## 2.2 Supporting Libraries

| Library | Responsibility |
|---|---|
| TanStack Query | Server state and data fetching |
| React Hook Form | Form management |
| Zod | Data validation |
| Lucide React Native | Icons |
| Expo Image Picker | Selecting photos |
| Expo Image | Image rendering |
| Expo Notifications | Notifications |
| Expo SecureStore | Secure local storage |

Before installing or upgrading dependencies, inspect the existing package.json and verify compatibility with the installed Expo SDK.

Never perform unnecessary dependency upgrades.

Never use force installation to bypass dependency conflicts without investigating their cause.

# 3. Application Architecture

Use a feature-based architecture.

The application should separate:

1. Routing and screens.
2. Reusable UI components.
3. Feature-specific logic.
4. Backend integration.
5. Shared types and utilities.
6. Application-wide providers.

## 3.1 Target Folder Structure

The following is the intended architecture, not an instruction to create every file immediately.

Our-Little-World/
│
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login.tsx
│   │   │   └── _layout.tsx
│   │   │
│   │   ├── (tabs)/
│   │   │   ├── index.tsx
│   │   │   ├── memories.tsx
│   │   │   ├── wishlist.tsx
│   │   │   ├── chat.tsx
│   │   │   ├── plans.tsx
│   │   │   └── _layout.tsx
│   │   │
│   │   ├── love-notes/
│   │   ├── important-days/
│   │   ├── profile/
│   │   ├── settings/
│   │   └── _layout.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── memories/
│   │   ├── wishlist/
│   │   ├── love-notes/
│   │   ├── plans/
│   │   ├── chat/
│   │   └── important-days/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   └── query/
│   │
│   ├── constants/
│   │   └── theme.ts
│   │
│   ├── hooks/
│   ├── providers/
│   ├── types/
│   └── utils/
│
├── .env
├── .env.example
├── .gitignore
├── app.json
├── package.json
├── tsconfig.json
└── README.md

Folder and file creation must happen incrementally.

Do not create empty placeholder files for every planned feature.

## 3.2 Architectural Responsibilities

### app/

Contains Expo Router routes and layouts.

Screen files should focus on page composition and navigation.

### components/

Contains reusable UI elements.

Examples:

- Buttons.
- Text inputs.
- Cards.
- Modals.
- Empty states.
- Loading indicators.
- Shared navigation components.

### features/

Contains feature-specific functionality.

Each feature may contain:

- Components.
- Hooks.
- Services.
- Validation schemas.
- Feature-specific types.

Avoid duplicating functionality between features.

### lib/

Contains shared external service configurations.

Examples:

- Supabase client.
- TanStack Query configuration.

### constants/

Contains shared configuration and design tokens.

### providers/

Contains application-wide context providers.

### types/

Contains shared TypeScript types.

### utils/

Contains reusable helper functions.

# 4. Navigation Architecture

Use Expo Router with a custom bottom tab bar.

The primary navigation consists of:

1. Home.
2. Memories.
3. Wishlist.
4. Chat.
5. Plans.

Additional screens:

- Love Notes.
- Important Days.
- Profile.
- Settings.
- Authentication.

The custom bottom tab bar must follow the Romantic Journal design direction.

Requirements:

- Consistent iconography.
- Clear active-tab state.
- Comfortable touch targets.
- Smooth transitions.
- Android-safe-area handling.
- No default Expo starter navigation appearance.

Do not use the old Expo starter Explore screen as part of the final product.

# 5. Design System

Use the approved visual identity.

## 5.1 Colors

| Token | Value |
|---|---|
| warmCream | #F8F1EA |
| dustyPink | #EBCFD2 |
| softRose | #C98291 |
| mutedBurgundy | #875968 |
| softBeige | #E9DED3 |
| warmCharcoal | #55464A |

Use semantic design tokens instead of scattering raw color values throughout components.

## 5.2 Typography

- DM Sans for primary interface text.
- Playfair Display for selected display headings.

Verify font assets and loading behavior before using custom fonts.

## 5.3 Interface Rules

- Light Mode only for MVP.
- Rounded components.
- Consistent spacing.
- Warm backgrounds.
- Subtle shadows.
- Restrained animations.
- Accessible text contrast.
- Consistent loading, error, and empty states.

Avoid excessive gradients, decorations, and unnecessary animations.

# 6. Supabase Architecture

Supabase provides authentication, database, storage, and realtime capabilities.

The mobile application must communicate with Supabase through the approved client configuration.

## 6.1 Authentication

Only two predetermined email accounts are authorized.

Requirements:

- Both accounts are provisioned through a controlled process.
- No public sign-up interface.
- No unrestricted account creation.
- Unauthorized accounts must be rejected.
- Both authorized partners have equal application permissions.
- Authentication state must be checked before displaying protected screens.

Do not assume that hiding the registration screen is sufficient security.

The backend must enforce access restrictions.

## 6.2 Supabase Client Configuration

Use environment variables for public client configuration.

Expected variables:

- EXPO_PUBLIC_SUPABASE_URL
- EXPO_PUBLIC_SUPABASE_ANON_KEY

If the Supabase project uses a publishable key, use the appropriate supported key configuration.

The service-role key must never be included in:

- Mobile source code.
- EXPO_PUBLIC environment variables.
- Client-side configuration.
- Git repositories.
- Application bundles.

Privileged operations must run in a trusted server-side environment.

## 6.3 Database Tables

The planned database contains eleven primary application tables.

| Table | Responsibility |
|---|---|
| profiles | Partner profile information |
| couples | Shared couple identity |
| couple_members | Relationship between users and a couple |
| memories | Shared memories |
| memory_photos | Photos associated with memories |
| wishlist_items | Shared wishlist |
| love_notes | Saved romantic messages |
| plans | Shared activities and plans |
| chat_messages | Private chat messages |
| important_days | Important dates and reminders |
| device_tokens | Device notification tokens |

Supabase Auth maintains authentication users separately from these application tables.

## 6.4 Relationships

The intended relationships include:

- A couple has two authorized members.
- Each member references an authenticated user.
- Profiles belong to authenticated users.
- Memories belong to a couple.
- Memory photos belong to memories.
- Wishlist items belong to a couple.
- Love notes belong to a couple.
- Plans belong to a couple.
- Chat messages belong to a couple and have a sender.
- Important days belong to a couple.
- Device tokens are associated with authenticated users and their devices.

Foreign keys and deletion behavior must be explicitly designed.

Do not independently redesign the approved database schema.

## 6.5 Row Level Security (RLS)

RLS is mandatory for every private application table.

The core access principle:

An authenticated user may access shared application data only when they are one of the two authorized members of the associated couple.

Policies must be checked for:

- SELECT.
- INSERT.
- UPDATE.
- DELETE.

Additional safeguards:

1. Validate couple membership on every relevant operation.
2. Prevent users from changing ownership or identity fields improperly.
3. Prevent unauthorized membership changes.
4. Enforce the maximum of two couple members.
5. Prevent third-party accounts from joining.
6. Protect chat messages from unrelated accounts.
7. Validate photo metadata ownership.
8. Restrict updates to sensitive columns, including read-state fields in Love Notes where applicable.

RLS policies must be reviewed together with PostgreSQL grants and constraints.

Do not rely on client-side checks as a replacement for RLS.

## 6.6 Storage Security

Photos and attachments must use private Supabase Storage buckets.

Planned usage:

- Memory photos.
- Chat photo attachments.

Requirements:

- No public bucket for private relationship media.
- Authenticated access must be validated.
- Storage paths must be associated with the correct couple and resource.
- Upload, read, and delete policies must validate authorization.
- File type and file size must be validated.
- Signed URLs should be used when temporary access is required.

Bucket names and exact storage path conventions must be finalized before implementing uploads.

When deleting a memory or chat message, account for the associated Storage objects to avoid orphaned files.

# 7. Realtime Chat Architecture

The chat feature uses Supabase Realtime.

Requirements:

- Text messages.
- Photo attachments.
- Sender identification.
- Message timestamps.
- Message history.
- Realtime updates.
- Loading and error handling.

Realtime subscriptions must be restricted to authorized users.

Subscriptions must be cleaned up when no longer needed.

Do not implement voice calls, video calls, or voice messages in the MVP.

# 8. Data Management

Use TanStack Query for server-state management.

Responsibilities:

- Fetching data.
- Caching.
- Refreshing.
- Mutation handling.
- Loading states.
- Error states.
- Query invalidation.

Avoid unnecessary global state management.

Local UI state should remain local when possible.

Use React Hook Form and Zod for form handling and validation where appropriate.

Validate important data both on the client and at the backend/database level.

# 9. Notifications

Use Expo Notifications for important-date reminders.

The device_tokens table is intended to support device notification registration.

Notification implementation must account for:

- Permission requests.
- Device token registration.
- Token updates.
- Reminder scheduling.
- Invalid or expired tokens.
- Secure server-side notification operations when required.

Do not assume that local notifications and server-triggered push notifications have identical capabilities.

Choose the implementation method after reviewing the final reminder requirements.

# 10. Security Requirements

Security must be implemented from the beginning.

Mandatory rules:

1. No service-role key in the client.
2. No public registration.
3. No third-party account access.
4. RLS enabled and tested on private tables.
5. Private Storage buckets.
6. Secure authentication-session handling.
7. Input validation.
8. Safe error handling.
9. No sensitive credentials in source control.
10. Test access with both authorized accounts and an unauthorized third account.

The application must be tested with separate user sessions.

Never claim the application is secure merely because the UI hides restricted features.

# 11. Error and Loading States

Every data-driven screen must handle:

- Initial loading.
- Empty data.
- Network failure.
- Unauthorized access.
- Validation failure.
- Upload failure.
- Unexpected server errors.

Use clear and friendly messages.

Do not expose database internals, credentials, or sensitive server information to users.

# 12. Testing Strategy

Testing must be incremental.

## 12.1 Functional Testing

Verify:

- Authentication.
- Navigation.
- Creating memories.
- Uploading memory photos.
- Wishlist status updates.
- Love Notes.
- Creating plans.
- Sending and receiving chat messages.
- Chat photo attachments.
- Important Days.
- Notifications.

## 12.2 Security Testing

Verify:

- Authorized account 1 can access shared data.
- Authorized account 2 can access shared data.
- An unauthorized third account cannot access shared data.
- Unauthorized inserts, updates, and deletes are rejected.
- Private Storage objects cannot be accessed by unrelated users.
- Users cannot modify protected ownership fields.

## 12.3 Device Testing

Primary test device:

Android phone running Expo Go during development.

Test layouts, keyboard behavior, image handling, safe areas, navigation, and performance on the actual device.

# 13. Development Rules for Claude

Claude must follow these rules:

1. Inspect existing project files before changing them.
2. Preserve working configurations unless a change is necessary.
3. Follow the installed Expo SDK and dependency compatibility.
4. Use TypeScript consistently.
5. Avoid unnecessary dependencies.
6. Do not generate the entire application in one step.
7. Implement one clearly defined stage at a time.
8. Explain the purpose of new files and important changes.
9. Provide complete file contents when asking the project owner to replace a file.
10. Identify the exact file path for every change.
11. Provide exact terminal commands when needed.
12. Never silently change approved product decisions.
13. Never expose secrets.
14. Never weaken RLS or authentication rules to make a feature work.
15. Test and verify each stage before continuing.

If a requested implementation conflicts with the architecture or security requirements, explain the conflict and request approval.

# 14. Implementation Order

Use the following development sequence:

**Stage 1 — Project Foundation**
- Inspect the Expo project.
- Establish the final folder structure.
- Remove or replace starter template elements carefully.
- Configure the base application layout.

**Stage 2 — Design System**
- Configure colors.
- Configure typography.
- Create reusable UI components.
- Establish spacing and visual conventions.

**Stage 3 — Navigation**
- Implement Expo Router layouts.
- Implement custom bottom tabs.
- Add the primary screen structure.

**Stage 4 — Authentication**
- Configure Supabase.
- Implement secure login.
- Enforce the two-account restriction.
- Test unauthorized access.

**Stage 5 — Database and Security**
- Apply approved database migrations.
- Configure RLS.
- Configure private Storage.
- Test authorization with three separate accounts.

**Stage 6 — Core Features**
- Home.
- Memories.
- Wishlist.
- Love Notes.
- Plans.
- Private Chat.
- Important Days.

**Stage 7 — Notifications**
- Configure device registration.
- Implement reminders.
- Test notification behavior.

**Stage 8 — Quality Assurance**
- Functional testing.
- Security testing.
- Android device testing.
- UI refinement.
- Bug fixing.

Do not begin a later stage until the required work in the current stage has been reviewed.

---

**END OF TECHNICAL GUIDE**