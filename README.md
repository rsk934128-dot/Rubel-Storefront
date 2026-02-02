# Rubel Storefront

![Rubel Storefront Banner](https://picsum.photos/seed/rubel-banner/1280/640)

Welcome to **Rubel Storefront**, a modern and sleek application storefront built with Next.js, Tailwind CSS, and Supabase. This project serves as a platform to browse and discover powerful tools and applications.

## ✨ Features

![App Grid](https://picsum.photos/seed/rubel-grid/800/600)

### Current Features
- **Browse Apps**: View a list of applications fetched directly from a Supabase database.
- **Modern UI**: A beautiful, responsive grid layout to display apps with their icon, name, version, and category.
- **Install Apps**: A direct download link to install the `.apk` for each application.
- **Search**: Instantly search for apps by name.
- **Category Filtering**: Filter applications based on their category.
- **Skeleton Loading**: Smooth loading experience while apps are being fetched.
- **Error Handling**: Informative alerts for network or database issues.

### Future Roadmap
- **App Detail Page**: A dedicated page for each app with screenshots, detailed descriptions, and changelogs.
- **Admin Panel**: A secure dashboard for admins to add, update, and remove apps.
- **User Authentication**: Allow users to create accounts, log in, and manage their profiles.
- **Ratings & Reviews**: Enable users to rate and review applications.
- **Download Tracking**: Monitor how many times each app is downloaded.
- **Monetization**: Integrate payment gateways (like Stripe) to support paid apps or subscriptions.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
- **Database**: [Supabase](https://supabase.io/)
- **Language**: TypeScript

## 🔧 Getting Started

Follow these steps to get the project up and running on your local machine.

### 1. Clone the repository

First, clone this repository to your local machine.

### 2. Install Dependencies

Navigate to the project directory and install the required dependencies using npm:

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root of your project and add your Supabase credentials. You can find these in your Supabase project's API settings.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Set Up Supabase Database

To get the app working, you need to create an `apps` table in your Supabase database. You can use the following SQL script in the Supabase SQL Editor:

```sql
-- Create the apps table
create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  version text not null,
  icon_url text,
  apk_url text not null,
  category text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
alter table public.apps enable row level security;

-- Create a policy to allow public read access
create policy "Allow anon read"
on public.apps
for select
to anon
using (true);
```

You can also insert some sample data to see the app in action:

```sql
insert into public.apps (name, version, icon_url, apk_url, category) values
('NoteTaker Pro', '1.2.3', 'https://placehold.co/128x128.png', '#', 'Productivity'),
('Ultra VPN', '3.5.0', 'https://placehold.co/128x128.png', '#', 'Security'),
('SnapFX Editor', '2.1.0', 'https://placehold.co/128x128.png', '#', 'Photo & Video');
```

### 5. Run the Development Server

Now, you can start the development server:

```bash
npm run dev
```

Open your browser to see the result.

---

This project is built to be easily extendable. Feel free to contribute or suggest new features!
