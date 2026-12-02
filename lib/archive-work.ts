// Archive projects ("More projects" on /work). Content comes from Rizki's
// 2026 audit prompt. `year` and `stack` are optional: not every project has
// both, and an empty field is better than an invented one.

// Filter categories on /work. An item can sit in several (e.g. a café
// system is both a customer website and an admin dashboard).
export type WorkCategory = "web" | "dashboard" | "erp" | "finance";

export type ArchiveItem = {
  title: string;
  role?: string;
  year?: string;
  categories: WorkCategory[];
  sentence: string;
  stack?: string[];
  tags?: string[];
  /** Set only when the project has its own full case study page. */
  href?: string;
};

export const archiveWork: Record<"en" | "id", ArchiveItem[]> = {
  en: [
    {
      title: "Finance System for a Manufacturing Client",
      role: "Team Lead",
      year: "Feb – May 2025",
      categories: ["finance", "dashboard"],
      sentence:
        "Led a 4-person team building Balance Sheet, Income Statement, Cash Flow and Retained Earnings modules in Laravel & Filament. Delivered on time with a perfect score, cutting financial reporting time by 60%.",
      tags: ["FINANCE SYSTEM", "MANUFACTURING"],
      href: "/work/finance-system",
    },
    {
      title: "Café Kopi Tarik System",
      role: "Client project (subcontracted)",
      year: "2024",
      categories: ["web", "dashboard"],
      sentence:
        "One integrated system for the café's order processing, inventory management and sales tracking, with fewer manual errors and real-time monitoring of daily operations.",
      stack: ["PHP (native)", "HTML", "CSS"],
    },
    {
      title: "Hazel Restaurant System",
      role: "Personal project",
      year: "2024",
      categories: ["web", "dashboard"],
      sentence:
        "A restaurant system linking order processing, inventory control and financial tracking, so front of house and back office share the same data.",
      stack: ["PHP (native)", "HTML", "CSS"],
    },
    {
      title: "Epicor ERP Implementation (simulation)",
      role: "Project Manager",
      categories: ["erp"],
      sentence:
        "Led a team configuring Epicor ERP's Procurement, Sales and Production modules for a client case, designing workflow solutions and presenting the automation and efficiency gains.",
      stack: ["Epicor ERP"],
    },
    {
      title: "Basic ERP System",
      role: "Database Management course project",
      categories: ["erp", "dashboard"],
      sentence:
        "An ERP for inventory, sales and purchasing on a relational database designed from an ERD.",
      tags: ["SQL", "ERD"],
      stack: ["SQL", "ERD"],
    },
  ],
  id: [
    {
      title: "Finance System untuk Klien Manufaktur",
      role: "Team Lead",
      year: "Feb – Mei 2025",
      categories: ["finance", "dashboard"],
      sentence:
        "Memimpin tim 4 orang membangun modul Balance Sheet, Income Statement, Cash Flow, dan Retained Earnings di Laravel & Filament. Selesai tepat waktu dengan nilai sempurna, memangkas waktu laporan keuangan 60%.",
      tags: ["FINANCE SYSTEM", "MANUFAKTUR"],
      href: "/work/finance-system",
    },
    {
      title: "Sistem Café Kopi Tarik",
      role: "Proyek klien (subkontrak)",
      year: "2024",
      categories: ["web", "dashboard"],
      sentence:
        "Satu sistem terintegrasi untuk pemesanan, manajemen stok, dan pencatatan penjualan kafe, dengan kesalahan manual lebih sedikit dan pemantauan operasional harian secara real-time.",
      stack: ["PHP (native)", "HTML", "CSS"],
    },
    {
      title: "Sistem Hazel Restaurant",
      role: "Proyek pribadi",
      year: "2024",
      categories: ["web", "dashboard"],
      sentence:
        "Sistem restoran yang menghubungkan pemesanan, kontrol stok, dan pencatatan keuangan, sehingga front of house dan back office memakai data yang sama.",
      stack: ["PHP (native)", "HTML", "CSS"],
    },
    {
      title: "Implementasi Epicor ERP (simulasi)",
      role: "Project Manager",
      categories: ["erp"],
      sentence:
        "Memimpin tim mengonfigurasi modul Procurement, Sales, dan Production Epicor ERP untuk studi kasus klien, merancang solusi workflow dan mempresentasikan hasil otomasi serta efisiensinya.",
      stack: ["Epicor ERP"],
    },
    {
      title: "Sistem ERP Dasar",
      role: "Proyek mata kuliah Database Management",
      categories: ["erp", "dashboard"],
      sentence:
        "ERP untuk stok, penjualan, dan pembelian di atas database relasional yang dirancang dari ERD.",
      tags: ["SQL", "ERD"],
      stack: ["SQL", "ERD"],
    },
  ],
};
