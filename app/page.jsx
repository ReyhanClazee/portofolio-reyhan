'use client';
import {useEffect, useRef, useState} from 'react';
import LogoLoop from '../components/LogoLoop';
import ScrollVelocity from '../components/ScrollVelocity';

const NAV = [['Beranda', '#beranda'], ['Tentang', '#tentang'], ['Project', '#project'],
  ['Skill', '#skill'], ['Sertifikat', '#sertifikat'], ['Kontak', '#kontak']];

const PROJECTS = [
  {
    id: 'toolsku', num: '01', name: 'Toolsku', tag: '276 tools online, gratis, tanpa login',
    live: 'https://toolsku-ochre.vercel.app', repo: 'https://github.com/ReyhanClazee/toolsku',
    status: 'Online · tanpa login', cta: 'Buka Toolsku', kategori: 'Web tools', peran: 'Pembuat & pengelola', jenis: 'Website',
    pertanyaan: 'Kenapa tools online harus login dan mengunggah file pribadi?',
    ringkas: '276 tools gratis tanpa login dalam satu tempat. Banyak proses berjalan lokal di perangkat, label Local/Online jujur, dan hasilnya langsung bisa diunduh.',
    keputusan: 'Local-first dan label jujur: file pengguna sebisa mungkin tidak meninggalkan perangkat, dan tool yang memang online diberi label Online.',
    demoCats: ['Halaman utama'],
    shots: ['/toolsku/live.png'],
    flow: ['Pilih file', 'Proses di perangkat', 'Unduh hasil'],
    flowText: ['Pengguna memilih file dan tool yang dibutuhkan, tanpa login dan tanpa daftar.', 'File diproses lokal di browser untuk tool Local; tool Online diberi label jujur sebelum dipakai.', 'Hasil langsung diunduh. Kalau proses gagal, pesan error tampil apa adanya dan file asli tidak berubah.'],
    masalah: 'Tools online biasanya tersebar di banyak situs, sering memaksa login, membatasi ukuran file, dan mengunggah file pribadi ke server orang lain. Untuk kebutuhan harian seperti menggabungkan PDF, mengompres gambar, membuat QR, atau memotong audio, orang akhirnya bolak-balik situs yang tidak jelas privasinya. Toolsku menjawab itu dengan satu tempat berisi 276 tools yang gratis dan tanpa login, dengan label Local/Online yang jujur di tiap tool supaya pengguna tahu mana yang diproses di perangkatnya sendiri dan mana yang memang butuh layanan online.',
    kontribusi: 'Saya merancang dan membangun Toolsku bertahap per kelompok tool, dari kategori PDF, gambar, QR, audio, video, developer tools, sampai Unggulan. Setiap tool diuji satu-satu, label Local/Online dijaga jujur, dan proses lokal diutamakan supaya file pengguna tidak perlu meninggalkan perangkat. Saya juga mengurus deploy-nya di Vercel dan terus menambah serta merawat tool-nya sampai sekarang.',
    skill: ['JavaScript', 'HTML/CSS', 'Node.js', 'Vercel', 'yt-dlp/FFmpeg', 'Privasi local-first'],
  },
  {
    id: 'musehub', num: '02', name: 'Muse Hub', tag: 'Aplikasi Android open source multi-akun Muse (pre-release v0.9.28)',
    live: 'https://reyhanclazee.github.io/Muse-Hub/', repo: 'https://github.com/ReyhanClazee/Muse-Hub',
    status: 'Pre-release v0.9.28', cta: 'Lihat Muse Hub', kategori: 'Aplikasi Android', peran: 'Pembuat & pengelola', jenis: 'Android · open source',
    pertanyaan: 'Kenapa mengelola banyak akun Muse harus keluar-masuk terus?',
    ringkas: 'Satu aplikasi Android untuk banyak akun Muse: sesi terpisah per akun, chat pribadi dan grup multi-akun, status serta kuota tampil apa adanya.',
    keputusan: 'Status jujur apa adanya: pre-release ditulis pre-release, kuota yang belum diketahui ditulis belum diketahui, bukan dikarang.',
    demoCats: ['Beranda', 'Akun', 'Grup', 'Tugas', 'Pengaturan'],
    shots: ['/muse-hub/beranda.jpg', '/muse-hub/akun.jpg', '/muse-hub/grup.jpg', '/muse-hub/tugas.jpg', '/muse-hub/pengaturan.jpg'],
    flow: ['Pilih akun', 'Sesi terpisah per akun', 'Chat & status apa adanya'],
    flowText: ['Pengguna memilih akun Muse yang mau dipakai dari daftar akun tersimpan.', 'Tiap akun berjalan dengan sesinya sendiri, tidak tercampur antar-akun.', 'Chat pribadi/grup berjalan dan status serta kuota ditampilkan apa adanya, termasuk yang belum diketahui.'],
    masalah: 'Mengelola beberapa akun Muse sekaligus itu ribet: sesi tercampur, harus keluar-masuk akun, dan status atau kuota tiap akun tidak terlihat jelas. Muse Hub dibuat sebagai aplikasi Android open source untuk mengelola banyak akun Muse dalam satu tempat, dengan chat pribadi dan grup multi-akun, supaya tiap akun tetap punya sesinya sendiri dan statusnya ditampilkan apa adanya. Versi v0.9.28 sudah lolos test HP: grup multi-akun paralel dengan mode review jalan, markdown dirender rapi, screenshot bisa, dan backup data bisa. Statusnya tetap pre-release, belum diklaim aman final dan masih terus diurus.',
    kontribusi: 'Saya membangun Muse Hub dengan TypeScript, Vite, Tauri, dan Rust untuk Android, termasuk pemisahan sesi antar-akun, tampilan chat pribadi dan grup, serta halaman landing dan rilis pre-release-nya di GitHub. Saya menulis status pre-release secara jujur, menerima masukan pengujian, dan terus memperbaikinya.',
    skill: ['TypeScript', 'Vite', 'Tauri', 'Rust', 'Android', 'Open source'],
  },
  {
    id: 'compressku', num: '03', name: 'Compressku', tag: 'CLI kompres media massal lokal, open source MIT v0.5.0',
    live: 'https://github.com/ReyhanClazee/compressku', repo: 'https://github.com/ReyhanClazee/compressku',
    status: 'Open source MIT · v0.5.0', cta: 'Lihat Compressku di GitHub',
    kategori: 'CLI · open source', peran: 'Pembuat & pengelola', jenis: 'Python CLI/TUI',
    pertanyaan: 'Kenapa kompres file harus upload ke situs orang lain?',
    ringkas: 'Kompres foto, video, dan audio massal langsung di komputer sendiri, tanpa upload dan file asli tidak ditimpa. Dashboard terminal dengan cd/pwd, tempel, dan progress, preset Low/Medium/High/wa, target ukuran discord 19MB/email 24MB/formulir 2MB, preset custom, riwayat, dan config AppData.',
    keputusan: 'Lokal dan asli utuh: semua proses di perangkat sendiri, hasil masuk folder keluaran, dan target yang mustahil berhenti di batas layak dengan peringatan jujur, bukan dipaksa sampai rusak.',
    demoCats: ['Foto', 'Video', 'Audio'],
    shots: null,
    caseShots: ['/compressku/dashboard.png'],
    flow: ['Pilih file/folder', 'Kompres lokal', 'Hasil baru, asli utuh', 'Mustahil? Berhenti di batas layak'],
    flowText: ['Pengguna memilih file atau folder media, preset Low/Medium/High/wa, target ukuran, atau preset custom tersimpan.', 'Foto, video, dan audio dikompres massal di komputer sendiri tanpa upload; progress tampil dan bisa resize terminal.', 'Hasil ditulis sebagai file baru di folder keluaran, file asli tidak ditimpa, riwayat sesi tercatat.', 'Kalau target mustahil dicapai, Compressku berhenti di batas minimum layak, menyimpan hasil terkecil yang masih pantas, dan memberi peringatan belum masuk target.'],
    masalah: 'File foto, video, dan audio sering kegedean untuk dikirim, tapi situs kompres online memaksa upload file pribadi ke server orang lain, membatasi jumlah, dan hasilnya tidak selalu sesuai target ukuran platform. Compressku menjawabnya dengan CLI lokal: kompres massal tanpa upload, preset dan target ukuran per platform, preset custom yang bisa disimpan, riwayat, dan config di AppData. Statusnya open source MIT v0.5.0 dengan 44 tes otomatis lolos dan crosscheck; tes Windows sungguhan masih ditunggu, jadi belum diklaim terbukti di Windows.',
    kontribusi: 'Saya membangun Compressku dengan Python sebagai CLI dan dashboard TUI terminal: kompres foto/video/audio via Pillow dan FFmpeg, navigasi cd/pwd, tempel dan kursor, progress tahan resize, preset Low/Medium/High/wa, target discord/email/formulir, preset custom eksplisit dan simpan-terakhir, riwayat sesi, serta config AppData yang aman kalau rusak.',
    skill: ['Python', 'CLI', 'TUI', 'FFmpeg', 'Pillow', 'Open source MIT'],
  },
];


const SKILLS = [
  ['Bahasa', ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'Rust']],
  ['Web & Aplikasi', ['React', 'Next.js', 'Node.js', 'Vite', 'Tauri', 'Android', 'Vercel', 'GitHub Pages']],
  ['AI & Automation', ['Sistem AI Multi-Role', 'AI Workflow', 'Planning & Delegasi', 'QA & Crosscheck']],
  ['Tools & Deployment', ['Git', 'GitHub', 'VS Code', 'Remotion']],
];

const CERTS = [
  ['Belajar Dasar AI', '15 Februari 2026', '/sertifikat/AI-1.png', 'https://www.dicoding.com/certificates/JLX1V1WR5Z72'],
  ['Memulai Pemrograman Dengan Java', '9 Februari 2026', '/sertifikat/java-1.png', 'https://www.dicoding.com/certificates/L4PQ2OKJ2ZO1'],
  ['Memulai Pemrograman Dengan C', '8 Februari 2026', '/sertifikat/c-1.png', 'https://www.dicoding.com/certificates/07Z6J2EV2XQR'],
  ['Belajar Dasar Manajemen Proyek', '8 Februari 2026', '/sertifikat/proyek-1.png', 'https://www.dicoding.com/certificates/L4PQ2OJ4OZO1'],
];

function ProjectPanel() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState('demo');
  const [picked, setPicked] = useState(0);
  const [step, setStep] = useState(0);
  const [modal, setModal] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [simFail, setSimFail] = useState(false);
  const [ckPreset, setCkPreset] = useState('Medium');
  const [ckTarget, setCkTarget] = useState('discord 19MB');
  const modalRef = useRef(null);
  const openBtnRef = useRef(null);
  const p = PROJECTS[active];
  const other = PROJECTS[(active + 1) % PROJECTS.length];
  const go = (i) => {setActive((i + PROJECTS.length) % PROJECTS.length); setPicked(0); setStep(0); setSimStep(0); setSimFail(false);};
  useEffect(() => {
    if (!modal) return;
    const prevFocus = document.activeElement;
    const focusables = () => modalRef.current
      ? [...modalRef.current.querySelectorAll('button, a[href]')].filter((el) => !el.disabled)
      : [];
    const first = focusables()[0];
    if (first) first.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { setModal(false); return; }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const firstEl = items[0], lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; if (prevFocus && prevFocus.focus) prevFocus.focus();};
  }, [modal]);
  return (
    <div className="proj">
      <div className="proj-top">
        <div className="tabs" role="tablist">
          {PROJECTS.map((pr, i) => (
            <button key={pr.id} role="tab" aria-selected={active === i}
              className={active === i ? 'tab active' : 'tab'} onClick={() => go(i)}>
              <span className="mono">{pr.num}</span> {pr.name}
            </button>
          ))}
        </div>
        <div className="proj-nav">
          <span className="mono">{p.num} / 03</span>
          <button aria-label="Project sebelumnya" onClick={() => go(active - 1)}>←</button>
          <button aria-label="Project berikutnya" onClick={() => go(active + 1)}>→</button>
        </div>
      </div>
      <div className="panel proj-panel">
        <div className="proj-left">
          <p><span className="num-box mono">{p.num}</span> <span className="tag">{p.kategori}</span></p>
          <h3 className="proj-name">{p.name}</h3>
          <p className="tag">{p.peran}</p>
          <p className="proj-q">{p.pertanyaan}</p>
          <p>{p.ringkas}</p>
          <div className="chips">{p.skill.slice(0, 3).map((s) => <span className="chip static" key={s}>{s}</span>)}</div>
          <button ref={openBtnRef} className="btn" onClick={() => setModal(true)}>Baca studi kasus ↗</button>
        </div>
        <div className="proj-right">
          <div className="toggle" role="group" aria-label="Mode panel">
            <button className={mode === 'demo' ? 'on' : ''} onClick={() => setMode('demo')}>▷ Coba demo</button>
            <button className={mode === 'alur' ? 'on' : ''} onClick={() => setMode('alur')}>⌘ Alur sistem</button>
          </div>
          {mode === 'demo' ? (
            <>
              <div className="demo-card">
                <div className="demo-card-head"><strong>{p.name}</strong><span className="tag">{p.jenis}</span></div>
                {p.shots ? (
                  <img className="demo-shot" src={p.shots[picked]} alt={`Screenshot ${p.name} — ${p.demoCats[picked]}`} />
                ) : (
                  <div className="ck-demo">
                    <span className="tag">Jenis media</span>
                    <div className="chips">{p.demoCats.map((c, i) => <button key={c} className={picked === i ? 'chip on' : 'chip'} onClick={() => setPicked(i)}>{c}</button>)}</div>
                    <span className="tag">Preset</span>
                    <div className="chips">{['Low', 'Medium', 'High', 'wa'].map((c) => <button key={c} className={ckPreset === c ? 'chip on' : 'chip'} onClick={() => setCkPreset(c)}>{c}</button>)}</div>
                    <span className="tag">Target</span>
                    <div className="chips">{['discord 19MB', 'email 24MB', 'formulir 2MB'].map((c) => <button key={c} className={ckTarget === c ? 'chip on' : 'chip'} onClick={() => setCkTarget(c)}>{c}</button>)}</div>
                    <pre className="ck-term mono">{`$ compressku folder/ --preset ${ckPreset} --platform ${ckTarget.split(' ')[0]}\n# ${p.demoCats[picked]} dikompres lokal, tanpa upload\n# target ${ckTarget} · asli tidak ditimpa`}</pre>
                  </div>
                )}
                <div className="demo-nums">
                  {p.demoCats.map((c, i) => (
                    <button key={c} className={picked === i ? 'on' : ''} onClick={() => setPicked(i)} aria-label={c}>
                      {String(i + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <p className="demo-status"><span>{p.status}</span>
                  <span className="tag">{p.demoCats[picked]}</span></p>
                <a className="btn demo-cta" href={p.live} target="_blank" rel="noreferrer">
                  {p.cta} →
                </a>
              </div>
              <p className="demo-note mono">{p.shots ? 'screenshot asli aplikasi' : 'contoh perintah Compressku'}</p>
            </>
          ) : (
            <>
              <ol className="flow-steps">
                {p.flow.map((s, i) => (
                  <li key={s}>
                    <button className={step === i ? 'on' : ''} onClick={() => setStep(i)}>
                      {String(i + 1).padStart(2, '0')}
                    </button>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="flow-card">
                <strong>{p.flow[step]}</strong>
<p>{p.flowText[step]}</p>
              </div>
              <p className="demo-note mono">alur sistem {p.name}</p>
            </>
          )}
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <div ref={modalRef} className="modal" role="dialog" aria-modal="true" aria-label={`Studi kasus ${p.name}`}
            onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="mono">PROYEK / {p.num}</span>
              <button className="modal-x" aria-label="Tutup studi kasus" onClick={() => setModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <h3 className="proj-name">{p.name}</h3>
              <p className="tag">{p.peran} · Proyek pribadi</p>
              <div className="chips">{p.skill.slice(0, 3).map((s) => <span className="chip static" key={s}>{s}</span>)}</div>
              <div className="sim">
                <strong>Simulasi · {p.flow.join(' → ')}</strong>
                <ol className="flow-steps">
                  {p.flow.map((s, i) => (
                    <li key={s}>
                      <button className={simStep === i ? 'on' : ''} onClick={() => {setSimStep(i); setSimFail(false);}}>{i + 1}</button>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
                <p>{simFail
                  ? 'Kalau gagal: status ditampilkan apa adanya dan pengguna bisa mencoba lagi, tanpa klaim berhasil palsu.'
                  : p.flowText[simStep]}</p>
                <div className="sim-actions">
                  <button className="btn" onClick={() => {setSimFail(false); setSimStep(Math.min(simStep + 1, p.flow.length - 1));}}>
                    {simStep === p.flow.length - 1 ? 'Selesai' : 'Lanjut'}
                  </button>
                  <button className="btn ghost" onClick={() => setSimFail(true)}>Coba jika gagal</button>
                </div>
              </div>
              {(p.caseShots || p.shots) && (
                <div className={p.caseShots ? 'modal-case-shot' : 'modal-shots'}>
                  {(p.caseShots || p.shots).map((src, i) => (
                    <figure key={src}>
                      <img src={src} alt={p.caseShots ? `Screenshot dashboard asli ${p.name}` : `Screenshot asli ${p.name} ${p.demoCats[i]}`} loading="lazy" />
                      {p.caseShots && <figcaption className="demo-note mono">screenshot dashboard asli Compressku</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
              <h4>Masalah</h4><p>{p.masalah}</p>
              <h4>Kontribusi saya</h4><p>{p.kontribusi}</p>
              <h4>Keputusan desain</h4><p>{p.keputusan}</p>
              <h4>Skill</h4>
              <div className="chips">{p.skill.map((s) => <span className="chip static" key={s}>{s}</span>)}</div>
              <div className="modal-foot">
                <a href={p.repo} target="_blank" rel="noreferrer">Kode di GitHub ↗</a>
                <button className="linklike" onClick={() => go(active + 1)}>Berikutnya · {other.name} ↗</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#beranda');
  const burgerRef = useRef(null);
  useEffect(() => {
    const ids = NAV.map(([, href]) => href.slice(1));
    const onScroll = () => {
      let current = '#beranda';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = '#' + id;
      }
      setActive(current);
    };
    const onHash = () => { if (location.hash) setActive(location.hash); };
    onHash(); onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        if (burgerRef.current) burgerRef.current.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#beranda">Reyhan<span className="stamp">.</span></a>
        <button ref={burgerRef} className={menuOpen ? 'burger open' : 'burger'}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-controls="menu-utama"
          aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav id="menu-utama" className={menuOpen ? 'open' : ''}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'aktif' : ''}
              aria-current={active === href ? 'true' : undefined}
              onClick={() => {setMenuOpen(false); setActive(href);}}>{label}</a>
          ))}
        </nav>
      </header>

      <section id="beranda" className="hero">
        <div>
          <p className="mono label">01 — Beranda</p>
          <h1>Reyhan <span className="thin">(Clazepl)</span></h1>
          <p className="role">Pelajar · Web Developer · AI Workflow Builder</p>
          <p className="lead">Pelajar yang memikirkan ide pemecah masalah dan membangunnya jadi produk web serta sistem AI multi-role yang benar-benar jalan.</p>
          <a className="btn big" href="#project">Lihat Project ↓</a>
        </div>
        <figure className="avatar">
          <img src="/avatar-reyhan.jpg" alt="Avatar Reyhan" />
        </figure>
      </section>

      <ScrollVelocity text="WEB DEVELOPER • AI WORKFLOW • PROBLEM SOLVER • " />
      <ScrollVelocity text="TOOLSKU • MUSE HUB • COMPRESSKU • SISTEM AI MULTI-ROLE • " reverse />

      <section id="tentang" className="section">
        <p className="mono label">02 — Tentang</p>
        <div className="tentang-grid">
          <figure className="avatar tentang-foto"><img src="/avatar-reyhan.jpg" alt="Avatar Reyhan" /></figure>
          <div>
        <h2>Pemecah masalah, bukan sekadar pembuat halaman.</h2>
        <p>Saya pelajar yang fokus pada web development dan AI development. Keahlian utama saya merancang sistem AI otomatis dengan role AI masing-masing: perencanaan dan delegasi tugas antar-agen, audit QA, dan crosscheck hasil sebelum dianggap selesai. Bukan membuat model AI dari nol, melainkan merancang workflow multi-role yang membuat pekerjaan besar bisa dibagi, diaudit, dan diselesaikan dengan rapi.</p>
          </div>
        </div>
      </section>

      <section id="project" className="section">
        <p className="mono label">03 — Project</p>
        <h2>Project saya<span className="stamp">.</span></h2>
        <ProjectPanel />
      </section>

      <section id="skill" className="section">
        <p className="mono label">04 — Skill</p>
        <h2>Tech stack &amp; tools.</h2>
        <LogoLoop />
        <div className="skill-grid">
          <div>
            {SKILLS.map(([cat, items]) => (
              <div className="skill-cat" key={cat}>
                <h4>{cat}</h4>
                <div className="chips">{items.map((s) => <span className="chip static" key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
          <aside className="status-box">
            <h4>Status aplikasi.</h4>
            <div className="status-row"><span className="dot on" /><div><strong>Toolsku</strong><br /><span className="tag">toolsku-ochre.vercel.app</span></div><span className="badge on">Online</span></div>
            <div className="status-row"><span className="dot warn" /><div><strong>Muse Hub</strong><br /><span className="tag">Aplikasi Android · pre-release v0.9.28</span></div><span className="badge warn">Pre-release</span></div>
            <div className="status-row"><span className="dot on" /><div><strong>Compressku</strong><br /><span className="tag">CLI Python · open source MIT v0.5.0</span></div><span className="badge on">Open source</span></div>
          </aside>
        </div>
      </section>

      <section id="sertifikat" className="section">
        <p className="mono label">05 — Sertifikat</p>
        <h2>Sertifikat.</h2>
        <h3 className="sub-head">Badge</h3>
        <div className="badge-grid">
          <a className="badge-card" href="https://oaiacademy.credential.net/09153a5b-0bcb-4f51-85cf-5abf2f5d1d7c" target="_blank" rel="noreferrer">
            <img className="badge-ikon" src="/ikon/openai.svg" alt="" loading="lazy" />
            <span className="badge-teks"><strong>AI Foundations</strong><span>OpenAI Academy · Desember 2026 · Verifikasi ↗</span></span>
          </a>
          <a className="badge-card" href="https://academy.claude.com/verify/be045c97588e4becb66b5ec935e4150c" target="_blank" rel="noreferrer">
            <img className="badge-ikon" src="/ikon/claude.svg" alt="" loading="lazy" />
            <span className="badge-teks"><strong>Claude Code 101</strong><span>Anthropic / Claude Academy · 29 Desember 2026 · Verifikasi ↗</span></span>
          </a>
          <a className="badge-card" href="https://academy.claude.com/verify/1dee67630763b2bcb830fd686ad8e8aa" target="_blank" rel="noreferrer">
            <img className="badge-ikon" src="/ikon/claude.svg" alt="" loading="lazy" />
            <span className="badge-teks"><strong>Introduction to Claude Cowork</strong><span>Anthropic / Claude Academy · 29 Desember 2026 · Verifikasi ↗</span></span>
          </a>
          <a className="badge-card" href="https://academy.claude.com/verify/ad0e134e60b0463d94f2c3d51f28a873" target="_blank" rel="noreferrer">
            <img className="badge-ikon" src="/ikon/claude.svg" alt="" loading="lazy" />
            <span className="badge-teks"><strong>Claude 101</strong><span>Anthropic / Claude Academy · 29 Desember 2026 · Verifikasi ↗</span></span>
          </a>
        </div>
        <h3 className="sub-head">Sertifikat Dicoding</h3>
        <div className="cert-grid">
          {CERTS.map(([title, date, img, url]) => (
            <a className="cert" key={url} href={url} target="_blank" rel="noreferrer">
              <img src={img} alt={`Sertifikat ${title}`} loading="lazy" />
              <strong>{title}</strong>
              <span className="mono">{date} · Verifikasi ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section id="kontak" className="section">
        <p className="mono label">06 — Kontak</p>
        <h2>Ngobrol di sini.</h2>
        <div className="contact">
          <a href="https://www.tiktok.com/@Clazepl" target="_blank" rel="noreferrer">TikTok <strong>@Clazepl</strong> ↗</a>
          <a href="https://www.instagram.com/Clazepl" target="_blank" rel="noreferrer">Instagram <strong>@Clazepl</strong> ↗</a>
          <a href="https://github.com/ReyhanClazee" target="_blank" rel="noreferrer">GitHub <strong>ReyhanClazee</strong> ↗</a>
        </div>
      </section>

      <footer className="footer-penutup">
        <div className="fp-brand">
          <strong>Reyhan (Clazepl)</strong>
          <span>Pelajar · Web Developer · AI Workflow Builder</span>
        </div>
        <nav className="fp-nav" aria-label="Navigasi footer">
          <a href="#beranda">Beranda</a><a href="#tentang">Tentang</a><a href="#project">Project</a><a href="#skill">Skill</a><a href="#sertifikat">Sertifikat</a><a href="#kontak">Kontak</a>
        </nav>
        <div className="fp-kolom">
          <span className="mono fp-judul">Kontak</span>
          <a href="https://www.tiktok.com/@Clazepl" target="_blank" rel="noreferrer">TikTok @Clazepl ↗</a>
          <a href="https://www.instagram.com/Clazepl" target="_blank" rel="noreferrer">Instagram @Clazepl ↗</a>
          <a href="https://github.com/ReyhanClazee" target="_blank" rel="noreferrer">GitHub ReyhanClazee ↗</a>
        </div>
        <div className="fp-kolom">
          <span className="mono fp-judul">Project</span>
          <a href="https://toolsku-ochre.vercel.app" target="_blank" rel="noreferrer">Toolsku ↗</a>
          <a href="https://github.com/ReyhanClazee/toolsku" target="_blank" rel="noreferrer">Repo Toolsku ↗</a>
          <a href="https://reyhanclazee.github.io/Muse-Hub/" target="_blank" rel="noreferrer">Muse Hub ↗</a>
          <a href="https://github.com/ReyhanClazee/Muse-Hub" target="_blank" rel="noreferrer">Repo Muse Hub ↗</a>
          <a href="https://github.com/ReyhanClazee/compressku" target="_blank" rel="noreferrer">Compressku · MIT v0.5.0 ↗</a>
        </div>
        <div className="fp-bawah mono">
          <span>© 2026 Reyhan (Clazepl)</span>
          <a href="#beranda">Kembali ke atas ↑</a>
        </div>
      </footer>
    </main>
  );
}
