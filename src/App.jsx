import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Code2,
  Terminal,
  Check,
  Copy,
  Briefcase,
  GraduationCap,
  Award,
  Palette,
  MapPin,
  MessageCircle,
  Sparkles
} from 'lucide-react';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12
    }
  }
};

export default function App() {
  const [copied, setCopied] = useState(false);
  const email = "alpitrah125@gmail.com";
  const whatsappNumber = "6289653758284";
  const displayPhone = "0896-5375-8284";

  // Pastikan halaman selalu dimulai dari paling atas saat pertama dibuka/di-refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const experiences = [
    {
      role: "Waiter",
      company: "ION Pool and Cafe Sutoyo",
      period: "Juni 2026 – Oktober 2026",
      points: [
        "Menata meja dan perlengkapan biliar sesuai permintaan pelanggan secara sigap.",
        "Mengantarkan pesanan makanan dan minuman dengan pelayanan ramah serta tepat waktu.",
        "Memberikan rekomendasi menu unggulan kepada pelanggan untuk meningkatkan pengalaman berkunjung."
      ]
    },
    {
      role: "Praktek Kerja Nyata (Web Developer)",
      company: "KSR PMI Unit ITN Malang",
      period: "Februari 2025 – Maret 2025",
      points: [
        "Mengembangkan website profil organisasi menggunakan PHP dan framework Laravel.",
        "Membangun fitur CRUD terstruktur untuk sistem pendataan dan peminjaman barang KSR PMI.",
        "Merancang dan mengelola struktur database menggunakan SQL."
      ]
    },
    {
      role: "Praktek Kerja Industri (Multimedia)",
      company: "Whusss Production",
      period: "Desember 2018 – Maret 2019",
      points: [
        "Melakukan retouching dan manipulasi foto menggunakan Adobe Photoshop.",
        "Mengedit konten video promosi dan dokumentasi menggunakan Adobe Premiere Pro.",
        "Membuat desain grafis poster publikasi menggunakan Corel Draw."
      ]
    }
  ];

  const projects = [
    {
      title: "Sistem Peminjaman Barang KSR PMI",
      category: "Full-Stack Web Application",
      description:
        "Website informasi organisasi sekaligus sistem manajemen inventaris dan pengajuan peminjaman barang berbasis CRUD.",
      tech: ["PHP", "Laravel", "SQL", "HTML/CSS"]
    },
    {
      title: "POS Kopi Studio",
      category: "Point of Sale System",
      description:
        "Aplikasi kasir kedai kopi modern dengan pengelolaan katalog menu, variasi add-ons, pencatatan transaksi, dan manajemen kasir.",
      tech: ["React", "Node.js", "Express", "MySQL"]
    },
    {
      title: "Portofolio Desain & Video Editing",
      category: "Creative & Multimedia",
      description:
        "Kumpulan karya desain poster publikasi, olah foto digital, serta penyuntingan video untuk kebutuhan promosi dan dokumentasi.",
      tech: ["Corel Draw", "Photoshop", "Premiere Pro", "CapCut"]
    }
  ];

  const skillGroups = [
    {
      title: "Pemrograman & Web",
      icon: <Terminal className="h-4 w-4 text-amber-400" />,
      items: ["JavaScript", "PHP", "Laravel", "React", "HTML & CSS", "SQL / MySQL"]
    },
    {
      title: "Desain & Multimedia",
      icon: <Palette className="h-4 w-4 text-amber-400" />,
      items: ["Corel Draw", "Adobe Photoshop", "Adobe Premiere Pro", "Canva", "CapCut"]
    },
    {
      title: "Office & Sistem Operasi",
      icon: <Code2 className="h-4 w-4 text-amber-400" />,
      items: ["Microsoft Word", "Microsoft Excel", "PowerPoint", "Google Spreadsheet", "Windows", "Linux"]
    }
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 bg-grid-pattern text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Ambient Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.18, 0.28, 0.18]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full bg-amber-500/25 blur-[130px]"
      />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-sm font-semibold tracking-wider text-amber-400 flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            ALFITRAH.DEV
          </button>
          <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-400">
            <a href="#pengalaman" onClick={(e) => scrollToSection(e, 'pengalaman')} className="hover:text-amber-400 transition-colors">Pengalaman</a>
            <a href="#proyek" onClick={(e) => scrollToSection(e, 'proyek')} className="hover:text-amber-400 transition-colors">Proyek</a>
            <a href="#pendidikan" onClick={(e) => scrollToSection(e, 'pendidikan')} className="hover:text-amber-400 transition-colors">Pendidikan</a>
            <a href="#kontak" onClick={(e) => scrollToSection(e, 'kontak')} className="hover:text-amber-400 transition-colors">Kontak</a>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10 mx-auto max-w-4xl px-5 py-12 space-y-24">
        {/* Hero Section */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5 pt-4"
        >
          <motion.div
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs text-zinc-300 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            Kota Batu, Jawa Timur
          </motion.div>

          <motion.h1
            variants={fadeUpVariant}
            className="text-3xl font-bold tracking-tight sm:text-5xl text-white"
          >
            Muhammad Alfitrah,{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              S.Kom
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Lulusan S-1 Teknik Informatika Institut Teknologi Nasional Malang dengan latar belakang Multimedia. Berpengalaman mengembangkan aplikasi web berbasis PHP/Laravel & React, produksi konten kreatif, serta pelayanan pelanggan yang komunikatif.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-3 pt-2">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-medium text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> Hubungi WhatsApp
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#proyek"
              onClick={(e) => scrollToSection(e, 'proyek')}
              className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-amber-500/50 hover:bg-zinc-800 transition-colors"
            >
              Lihat Proyek
            </motion.a>
          </motion.div>
        </motion.section>

        {/* Experience Section */}
        <motion.section
          id="pengalaman"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-6 scroll-mt-20"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-semibold text-white">Pengalaman Kerja & Praktik</h2>
          </motion.div>

          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="group relative rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-5 sm:p-6 space-y-3 hover:border-amber-500/40 hover:bg-zinc-900/70 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-amber-400">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-800/80 px-2.5 py-1 rounded-md w-fit">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-400 leading-relaxed">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          id="proyek"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-6 scroll-mt-20"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-semibold text-white">Proyek & Karya</h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-5 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 transition-all"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-medium text-amber-400">{item.category}</span>
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((t, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-zinc-800/90 px-2.5 py-1 text-xs text-zinc-300 group-hover:bg-zinc-800 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education & Training Section */}
        <motion.section
          id="pendidikan"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-6 scroll-mt-20"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-semibold text-white">Pendidikan & Pelatihan</h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            <motion.div
              variants={fadeUpVariant}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-1.5 hover:border-zinc-700 transition-colors"
            >
              <span className="text-xs font-mono text-amber-400">2020 – 2026</span>
              <h3 className="font-semibold text-white">Institut Teknologi Nasional Malang</h3>
              <p className="text-sm text-zinc-300">S-1 Teknik Informatika</p>
              <p className="text-xs text-zinc-400 pt-1">IPK: 3.17</p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-1.5 hover:border-zinc-700 transition-colors"
            >
              <span className="text-xs font-mono text-amber-400">2017 – 2020</span>
              <h3 className="font-semibold text-white">SMK Negeri 3 Batu</h3>
              <p className="text-sm text-zinc-300">Jurusan Multimedia</p>
              <p className="text-xs text-zinc-400 pt-1">Nilai Rata-Rata: 86</p>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUpVariant}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 flex items-start gap-3.5 hover:border-zinc-700 transition-colors"
          >
            <Award className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-white text-sm sm:text-base">
                  Kelas Belajar Dasar Pemrograman Web – Dicoding
                </h3>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                  Juni 2024
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Mempelajari HTML semantik dan CSS untuk pengembangan front-end serta mempraktikkan pembuatan layout website responsif menggunakan Flexbox dan Media Query.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          id="keahlian"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-6"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-semibold text-white">Kemampuan & Tools</h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3"
              >
                <div className="flex items-center gap-2 font-medium text-sm text-white">
                  {group.icon}
                  <span>{group.title}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.08, backgroundColor: "rgba(245, 158, 11, 0.15)", borderColor: "rgba(245, 158, 11, 0.5)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="cursor-default rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          id="kontak"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUpVariant}
          className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/70 via-zinc-900/40 to-amber-950/10 p-6 sm:p-8 scroll-mt-20"
        >
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Kontak & Informasi</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Jl. Lahor No. 324, Kel. Pesanggrahan, Kec. Batu, Kota Batu, Jawa Timur.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-zinc-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp: {displayPhone}
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 hover:bg-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? "Email Disalin!" : email}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                <Mail className="h-4 w-4" /> Kirim Email
              </motion.a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="relative z-10 border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Muhammad Alfitrah, S.Kom. Dibangun dengan React & Tailwind CSS.
      </footer>
    </div>
  );
}