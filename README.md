# AuraDesk — Glassmorphism Productivity Dashboard

<p align="left">
  <a href="https://auradeskdashboard.netlify.app/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Canl%C4%B1_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Canlı Demo — Netlify" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0b0f19" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion 12" />
  <img src="https://img.shields.io/badge/Architecture-FSD-F59E0B?style=for-the-badge" alt="Feature-Sliced Design" />
</p>

React, TypeScript (Vite), Tailwind CSS, Framer Motion ve Lucide React kullanılarak **Feature-Sliced Design (FSD)** mimarisiyle geliştirilmiş modern, cam efektli (Glassmorphism) görev ve verimlilik yönetim paneli.

> **Canlı Demo:** [https://auradeskdashboard.netlify.app/](https://auradeskdashboard.netlify.app/)

## Ekran Görüntüsü

<p align="center">
  <img src="./docs/screenshots/auradesk-dashboard.jpg" alt="AuraDesk — Glassmorphism Productivity Dashboard Görünümü" width="100%" />
</p>

<p align="center">
  <em>AuraDesk Dashboard — KPI kartları, animasyonlu dairesel ilerleme halkası (Completion Ring), kategori/öncelik dağılım grafikleri ve odak görev listesi.</em>
</p>

---

## Özellikler

### Tasarım ve Hareket Dili (Glassmorphism + Spring Motion)

- **Hareketli Sıcak & Derin Mesh Gradient Arka Plan:** Koyu amber, terracotta, yumuşak mor ve derin lacivert tonlarında yumuşak geçişli animasyonlu arka plan.
- **Cam Efekti (`GlassCard`):** `bg-white/15 backdrop-blur-xl border border-white/25 shadow-xl rounded-2xl` tabanlı, hover durumunda hafif parlama ve spring yükselme efektine sahip bileşenler.
- **Framer Motion Animasyonları:**
  - `Dashboard` ve `Tasks` görünümleri arasında `AnimatePresence` ile akıcı fade + slide geçişleri.
  - KPI kartları için `staggerChildren` + spring fiziği.
  - KPI metriklerinde canlı sayı interpolasyonu (`AnimatedCounter`).
  - Görev eklendiğinde, filtrelendiğinde veya silindiğinde `layout` + `AnimatePresence mode="popLayout"` ile akıcı yeniden hizalanma.

### Tam CRUD ve Veri Kalıcılığı (`LocalStorage`)

- **Otomatik Seed Data:** `localStorage` boşsa uygulama ilk açıldığında 6 adet gerçekçi örnek görev otomatik olarak yüklenir. İstenildiğinde kenar çubuğundan **"Örnek Verileri Sıfırla"** butonu ile başlangıç verilerine dönülebilir.
- **Create (Ekle):** Glassmorphism modal (`CreateTaskModal`) üzerinden başlık, açıklama, kategori (`Work`, `Personal`, `Study`, `Design`), öncelik (`Low`, `Medium`, `High`) ve durum (`Todo`, `In Progress`, `Done`) seçilerek yeni görev eklenebilir.
- **Read (Listele & Analiz Et):**
  - **Dashboard Görünümü:** Toplam görev, tamamlanan, devam eden ve tamamlanma oranı için 4 animasyonlu KPI kartı; SVG tabanlı animasyonlu dairesel ilerleme halkası (**Completion Ring**); kategori ve öncelik dağılımını gösteren mini sütun grafikleri ve öncelikli görevler bölümü.
  - **Tasks Görünümü:** Gerçek zamanlı arama çubuğu, durum (`Todo`, `In Progress`, `Done`) ve öncelik (`High`, `Medium`, `Low`) filtreleri ile tüm görev listesi.
- **Update (Güncelle):** Görev kartı üzerinden tek tıkla `Done` / `Todo` durum geçişi ve düzenleme modalı (`EditTaskModal`) üzerinden tam güncelleme.
- **Delete (Sil):** Görev kartı üzerinden animasyonlu silme (`DeleteTaskButton`).

---

## Teknoloji Yığını

- **React 19** + **TypeScript 5**
- **Vite 6** (`@vitejs/plugin-react`)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Framer Motion 12**
- **Lucide React**
- **LocalStorage API**

---

## Mimari: Feature-Sliced Design (FSD)

Proje, katı FSD katman izolasyonu (`app` → `pages` → `widgets` → `features` → `entities` → `shared`) ve her slice için `index.ts` Public API kuralı ile yapılandırılmıştır. Üst katmanlar yalnızca alt katmanları import eder; ters yönlü veya yatay slice-içi geçişler yoktur.

```text
src/
├── app/
│   ├── styles/index.css
│   ├── App.tsx
│   └── main.tsx
├── pages/
│   ├── dashboard/
│   │   ├── ui/DashboardPage.tsx
│   │   └── index.ts
│   └── tasks/
│       ├── ui/TasksPage.tsx
│       └── index.ts
├── widgets/
│   ├── sidebar/
│   │   ├── ui/Sidebar.tsx
│   │   └── index.ts
│   ├── stats-overview/
│   │   ├── ui/StatsOverview.tsx
│   │   └── index.ts
│   └── task-board/
│       ├── ui/TaskBoard.tsx
│       └── index.ts
├── features/
│   ├── task-create/
│   │   ├── ui/CreateTaskModal.tsx
│   │   └── index.ts
│   ├── task-edit/
│   │   ├── ui/EditTaskModal.tsx
│   │   └── index.ts
│   ├── task-delete/
│   │   ├── ui/DeleteTaskButton.tsx
│   │   └── index.ts
│   └── task-filter/
│       ├── model/useTaskFilter.ts
│       ├── ui/TaskFilterBar.tsx
│       └── index.ts
├── entities/
│   └── task/
│       ├── model/types.ts
│       ├── model/storage.ts
│       ├── model/TaskContext.tsx
│       ├── ui/TaskCard.tsx
│       └── index.ts
└── shared/
    ├── ui/
    │   ├── GlassCard.tsx
    │   ├── AnimatedCounter.tsx
    │   ├── Modal.tsx
    │   └── index.ts
    └── lib/
        ├── cn.ts
        └── index.ts
```

---

## Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat
npm run dev

# 3. Üretim (production) derlemesi al
npm run build
```
