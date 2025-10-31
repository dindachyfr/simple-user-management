# 🧑‍💻 Simple User Management

A fun little CRUD playground built with **React 19**, **Vite**, **Redux Toolkit (RTK + Query)**, and **React Hook Form**.  

---

## ⚡️ Tech Stack

- ⚛️ **React 19** — The latest and greatest  
- 🧠 **Redux Toolkit + RTK Query** — For state & data fetching  
- 🪄 **React Hook Form** — For smooth and type-safe forms  
- 🚀 **Vite** — For lightning-fast development  

---

## ✨ Features

✅ Fetch user list from API (with RTK Query)  
✅ Add, edit, and delete users easily  
✅ Form validation powered by React Hook Form  
✅ Search users by name  
✅ Reusable modal + card components  
✅ Fully typed with TypeScript (no `any` monsters here 🦖)

---

## 🧰 Getting Started

Clone the repo and run it locally:

```bash
# Clone this project
git clone https://github.com/dindachyfr/simple-user-management.git

# Go inside
cd simple-user-management

# Install dependencies
npm install

# Run the dev server
npm run dev

🧠 How It Works

RTK Query handles all API calls (userApi.ts)

Slice handles local state (add, update, delete)

UserForm uses React Hook Form to manage inputs

Chakra-style components make everything look ✨ smooth

🧪 Usage

🆕 Add User: click the “Add” button and fill the form
✏️ Edit User: click the kebab menu (⋮) → “Edit”
🗑️ Delete User: same kebab menu → “Delete”
🔍 Search: type a name and filter in real-time