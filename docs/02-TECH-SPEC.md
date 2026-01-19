# TECH SPEC – SUPA Website (MVP)

## 1. Purpose
เอกสารนี้กำหนดรายละเอียดทางเทคนิคสำหรับการพัฒนา  
**SUPA – Brand Information Website (MVP)**  
ให้สอดคล้องกับ `01-PRD.md` อย่างเคร่งครัด

เป้าหมายคือ:
- เว็บเบา โหลดเร็ว
- ดูนิ่ง สุขุม
- แก้เนื้อหาได้ง่าย
- พร้อมขยายในอนาคต (post-MVP)

---

## 2. Tech Stack (MVP)

### Frontend
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Google Fonts (via next/font)

### Content
- **Format:** MDX (Markdown + JSX)
- **Location:** `/content`
- **Reason:**  
  - แก้เนื้อหาได้ง่าย
  - ไม่ต้อง CMS ใน MVP
  - เหมาะกับเว็บ information / brand

### SEO
- next/metadata
- Static generation (SSG)

### Deployment
- Vercel (recommended)
- Static-first

---

## 3. Project Structure (Recommended)

/
├─ app/
│ ├─ layout.tsx
│ ├─ page.tsx # Home
│ ├─ about/page.tsx
│ ├─ philosophy/page.tsx
│ ├─ contact/page.tsx
│ └─ scents/
│ ├─ page.tsx
│ ├─ supa-clean/page.tsx
│ ├─ supa-calm/page.tsx
│ └─ supa-fresh/page.tsx
│
├─ content/
│ ├─ about.mdx
│ ├─ philosophy.mdx
│ └─ scents/
│ ├─ supa-clean.mdx
│ ├─ supa-calm.mdx
│ └─ supa-fresh.mdx
│
├─ components/
│ ├─ Header.tsx
│ ├─ Footer.tsx
│ ├─ Hero.tsx
│ ├─ ScentCard.tsx
│ └─ Section.tsx
│
├─ styles/
│ └─ globals.css
│
├─ docs/
│ ├─ 01-PRD.md
│ └─ 02-TECH-SPEC.md
│
└─ tailwind.config.ts


---

## 4. Rendering Strategy

### Pages
- ใช้ **Static Generation (SSG)** ทุกหน้า
- ไม่มี server-side state

### Content Flow
- MDX → page.tsx → layout
- ไม่มี dynamic routing ซับซ้อนใน MVP

---

## 5. Routing Specification

| Route | Type | Description |
|-----|-----|------------|
| `/` | Static | Home |
| `/about` | Static | Brand story |
| `/scents` | Static | Overview กลิ่น |
| `/scents/supa-clean` | Static | กลิ่น Clean |
| `/scents/supa-calm` | Static | กลิ่น Calm |
| `/scents/supa-fresh` | Static | กลิ่น Fresh |
| `/philosophy` | Static | Brand philosophy |
| `/contact` | Static | Contact |

---

## 6. Content Specification

### 6.1 MDX Content Rules
- ใช้ภาษาไทยเป็นหลัก
- ประโยคสั้น อ่านง่าย
- ไม่ใช้ technical perfume terms หนัก
- ไม่มีราคา / CTA ซื้อ

### 6.2 Example Frontmatter (MDX)
```md
---
title: Supa Clean
description: Clean. Soft. Familiar.
---
