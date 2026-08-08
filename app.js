// ===================================================
//   ElektroAI — Main Application Logic
//   AI Assistant for Electrical Engineering
// ===================================================

// ============ TAB NAVIGATION ============
document.querySelectorAll('.nav-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const tabId = tab.dataset.tab;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${tabId}`).classList.add('active');
    if (tabId === 'signal') { drawSignal(); }
    if (tabId === 'logic') { selectGate('AND', document.getElementById('gateAND')); }
    if (tabId === 'components') { renderComponents(); }
  });
});

// ============ CHATBOT AI ============
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
let chatHistory = [];

// Electrical Engineering Knowledge Base
const elektroKnowledge = {
  // Hukum Ohm
  "ohm": {
    keywords: ["ohm", "hukum ohm", "tegangan", "arus", "hambatan", "resistansi", "v=ir", "volt", "ampere", "resistor"],
    response: `<h3>⚡ Hukum Ohm</h3>
<p>Hukum Ohm adalah salah satu hukum fundamental dalam teknik elektro yang menyatakan hubungan antara tegangan, arus, dan hambatan.</p>
<div class="formula-box">V = I × R</div>
<p>Dimana:</p>
<ul>
  <li><strong>V</strong> = Tegangan (Volt)</li>
  <li><strong>I</strong> = Arus listrik (Ampere)</li>
  <li><strong>R</strong> = Hambatan/Resistansi (Ohm, Ω)</li>
</ul>
<h4>🔄 Variasi Rumus:</h4>
<div class="formula-box">I = V/R &nbsp;&nbsp;|&nbsp;&nbsp; R = V/I</div>
<h4>📝 Contoh Soal:</h4>
<p>Jika tegangan = <strong>12V</strong> dan hambatan = <strong>4Ω</strong>, maka arus = 12/4 = <strong>3 Ampere</strong></p>
<h4>⚠️ Syarat Berlaku:</h4>
<ul>
  <li>Hanya berlaku untuk komponen <strong>ohmik</strong> (linier)</li>
  <li>Suhu harus konstan</li>
  <li>Tidak berlaku untuk komponen semikonduktor seperti dioda dalam kondisi non-linier</li>
</ul>`
  },
  "kirchhoff": {
    keywords: ["kirchhoff", "kvl", "kcl", "hukum kirchhoff", "loop", "node", "simpul"],
    response: `<h3>📐 Hukum Kirchhoff</h3>
<p>Ada dua hukum Kirchhoff yang sangat penting dalam analisis rangkaian:</p>
<h4>1️⃣ KVL — Kirchhoff's Voltage Law</h4>
<div class="formula-box">ΣV = 0 (di setiap loop tertutup)</div>
<p>Jumlah aljabar semua tegangan dalam suatu loop tertutup sama dengan <strong>nol</strong>. Artinya, jumlah kenaikan tegangan = jumlah penurunan tegangan.</p>
<h4>2️⃣ KCL — Kirchhoff's Current Law</h4>
<div class="formula-box">ΣI_masuk = ΣI_keluar</div>
<p>Jumlah arus yang masuk ke sebuah simpul (node) sama dengan jumlah arus yang keluar dari simpul tersebut. Hukum ini berdasarkan kekekalan muatan listrik.</p>
<h4>🔧 Aplikasi:</h4>
<ul>
  <li>Analisis rangkaian kompleks dengan banyak sumber tegangan</li>
  <li>Metode mesh analysis (menggunakan KVL)</li>
  <li>Metode node analysis (menggunakan KCL)</li>
  <li>Dasar dari semua simulasi SPICE</li>
</ul>`
  },
  "thevenin": {
    keywords: ["thevenin", "norton", "teorema", "thevenin norton", "ekuivalen"],
    response: `<h3>🔌 Teorema Thevenin & Norton</h3>
<p>Dua teorema penyederhanaan rangkaian yang sangat berguna:</p>
<h4>🟣 Teorema Thevenin</h4>
<p>Setiap rangkaian linear dengan dua terminal dapat disederhanakan menjadi <strong>satu sumber tegangan (Vth)</strong> dengan <strong>satu resistor seri (Rth)</strong>.</p>
<div class="formula-box">V_th = tegangan rangkaian terbuka</div>
<div class="formula-box">R_th = resistansi ekuivalen (sumber dimatikan)</div>
<h4>🔵 Teorema Norton</h4>
<p>Sama seperti Thevenin, tetapi menggunakan <strong>sumber arus (In)</strong> dengan <strong>resistor paralel (Rn)</strong>.</p>
<div class="formula-box">I_n = arus hubung singkat</div>
<div class="formula-box">R_n = R_th</div>
<h4>🔄 Konversi:</h4>
<div class="formula-box">V_th = I_n × R_th</div>
<h4>🎯 Langkah Thevenin:</h4>
<ol>
  <li>Lepas beban dari terminal</li>
  <li>Hitung V_oc (Vth)</li>
  <li>Matikan semua sumber independen</li>
  <li>Hitung R_th dari terminal</li>
  <li>Hubungkan kembali beban ke rangkaian ekuivalen</li>
</ol>`
  },
  "transistor": {
    keywords: ["transistor", "bjt", "mosfet", "fet", "transistor bjt", "npn", "pnp", "basis", "emitor", "kolektor"],
    response: `<h3>📡 Transistor BJT (Bipolar Junction Transistor)</h3>
<p>Transistor BJT adalah komponen semikonduktor tiga terminal yang berfungsi sebagai <strong>penguat</strong> atau <strong>saklar</strong>.</p>
<h4>🔩 Jenis BJT:</h4>
<ul>
  <li><strong>NPN</strong>: Arus mengalir dari Kolektor ke Emitor ketika arus Basis positif</li>
  <li><strong>PNP</strong>: Arus mengalir dari Emitor ke Kolektor ketika arus Basis negatif</li>
</ul>
<h4>📌 Terminal:</h4>
<ul>
  <li><strong>B (Basis)</strong>: Terminal kontrol (arus kecil)</li>
  <li><strong>C (Kolektor)</strong>: Terminal output (arus besar)</li>
  <li><strong>E (Emitor)</strong>: Terminal referensi</li>
</ul>
<h4>📊 Persamaan Dasar:</h4>
<div class="formula-box">I_C = β × I_B</div>
<div class="formula-box">I_E = I_C + I_B</div>
<p>Dimana <strong>β (hFE)</strong> adalah penguatan arus DC (biasanya 100-300).</p>
<h4>🔬 Mode Operasi:</h4>
<ul>
  <li><strong>Aktif</strong>: Sebagai penguat (linear)</li>
  <li><strong>Saturasi</strong>: Transistor ON (saklar tertutup)</li>
  <li><strong>Cutoff</strong>: Transistor OFF (saklar terbuka)</li>
</ul>`
  },
  "mosfet": {
    keywords: ["mosfet", "field effect", "fet", "jfet", "enhancement", "depletion", "gate", "drain", "source"],
    response: `<h3>💡 MOSFET (Metal-Oxide-Semiconductor FET)</h3>
<p>MOSFET adalah transistor yang dikontrol tegangan, bukan arus. Paling umum digunakan di elektronika modern.</p>
<h4>🔩 Jenis MOSFET:</h4>
<ul>
  <li><strong>N-channel Enhancement</strong>: VGS > Vth untuk ON</li>
  <li><strong>P-channel Enhancement</strong>: VGS < Vth untuk ON</li>
  <li><strong>Depletion type</strong>: ON by default</li>
</ul>
<h4>📌 Terminal:</h4>
<ul>
  <li><strong>G (Gate)</strong>: Input kontrol tegangan</li>
  <li><strong>D (Drain)</strong>: Output arus</li>
  <li><strong>S (Source)</strong>: Referensi</li>
</ul>
<h4>🌊 Region Operasi:</h4>
<ul>
  <li><strong>Cutoff</strong>: VGS < Vth → tidak ada arus</li>
  <li><strong>Linear/Ohmic</strong>: VDS kecil → seperti resistor variabel</li>
  <li><strong>Saturasi</strong>: VDS besar → penguat</li>
</ul>
<div class="formula-box">I_D (saturation) = (μn×Cox×W)/(2L) × (VGS - Vth)²</div>
<h4>✅ Keunggulan vs BJT:</h4>
<ul>
  <li>Input impedansi sangat tinggi</li>
  <li>Konsumsi daya lebih rendah</li>
  <li>Cocok untuk IC CMOS</li>
  <li>Switching lebih cepat</li>
</ul>`
  },
  "kapasitor": {
    keywords: ["kapasitor", "kapasitansi", "kondensator", "farad", "charging", "discharging", "filter kapasitor"],
    response: `<h3>🔋 Kapasitor</h3>
<p>Kapasitor adalah komponen yang menyimpan energi dalam medan listrik (electric field).</p>
<h4>📐 Rumus Dasar:</h4>
<div class="formula-box">Q = C × V</div>
<div class="formula-box">I = C × dV/dt</div>
<div class="formula-box">E = ½ × C × V²</div>
<h4>⚡ Reaktansi Kapasitif:</h4>
<div class="formula-box">Xc = 1 / (2π × f × C)</div>
<h4>🔗 Rangkaian Seri:</h4>
<div class="formula-box">1/C_total = 1/C1 + 1/C2 + 1/C3</div>
<h4>🔗 Rangkaian Paralel:</h4>
<div class="formula-box">C_total = C1 + C2 + C3</div>
<h4>📝 Jenis Kapasitor:</h4>
<ul>
  <li><strong>Elektrolitik</strong>: Kapasitansi besar, polar</li>
  <li><strong>Keramik</strong>: Kapasitansi kecil, non-polar, stabil</li>
  <li><strong>Film</strong>: Presisi tinggi</li>
  <li><strong>Tantalum</strong>: Kompak, reliable</li>
</ul>
<h4>🛠️ Aplikasi:</h4>
<ul>
  <li>Filter AC/DC (bypass dan decoupling)</li>
  <li>Rangkaian tuning frekuensi</li>
  <li>Power supply filtering</li>
  <li>Coupling sinyal AC</li>
</ul>`
  },
  "induktor": {
    keywords: ["induktor", "induktansi", "koil", "henry", "rlc", "induktif", "induktor"],
    response: `<h3>🔁 Induktor</h3>
<p>Induktor adalah komponen yang menyimpan energi dalam medan magnet. Berupa kawat yang dililitkan membentuk koil.</p>
<h4>📐 Rumus Dasar:</h4>
<div class="formula-box">V = L × dI/dt</div>
<div class="formula-box">E = ½ × L × I²</div>
<h4>⚡ Reaktansi Induktif:</h4>
<div class="formula-box">XL = 2π × f × L</div>
<h4>🔗 Rangkaian Seri:</h4>
<div class="formula-box">L_total = L1 + L2 + L3</div>
<h4>🔗 Rangkaian Paralel:</h4>
<div class="formula-box">1/L_total = 1/L1 + 1/L2 + 1/L3</div>
<h4>🌊 Rangkaian RLC:</h4>
<p>Frekuensi resonansi saat XL = XC:</p>
<div class="formula-box">f_r = 1 / (2π × √(LC))</div>
<h4>🛠️ Aplikasi:</h4>
<ul>
  <li>Filter frekuensi tinggi (HPF/LPF)</li>
  <li>Transformator</li>
  <li>Rangkaian tuning RF</li>
  <li>Penyimpan energi di DC-DC converter</li>
</ul>`
  },
  "opamp": {
    keywords: ["op-amp", "opamp", "operational amplifier", "penguat", "differensial", "integrator", "differentiator", "741"],
    response: `<h3>🔬 Op-Amp (Operational Amplifier)</h3>
<p>Op-Amp adalah penguat diferensial dengan penguatan sangat tinggi. Sangat fleksibel karena dapat dikonfigurasi dengan resistor eksternal.</p>
<h4>📌 Karakteristik Ideal:</h4>
<ul>
  <li>Penguatan terbuka (Aol) → ∞</li>
  <li>Impedansi input → ∞</li>
  <li>Impedansi output → 0</li>
  <li>Bandwidth → ∞</li>
</ul>
<h4>🔧 Konfigurasi Umum:</h4>
<h4>Inverting Amplifier:</h4>
<div class="formula-box">Av = -Rf / Rin</div>
<h4>Non-Inverting Amplifier:</h4>
<div class="formula-box">Av = 1 + Rf/R1</div>
<h4>Voltage Follower (Buffer):</h4>
<div class="formula-box">Av = 1 (V_out = V_in)</div>
<h4>Summing Amplifier:</h4>
<div class="formula-box">V_out = -(V1/R1 + V2/R2) × Rf</div>
<h4>🛠️ Aplikasi:</h4>
<ul>
  <li>Penguat instrumentasi</li>
  <li>Komparator tegangan</li>
  <li>Filter aktif (Butterworth, Chebyshev)</li>
  <li>Integrator dan Differentiator</li>
  <li>Osilator (Wien Bridge)</li>
</ul>`
  },
  "acdc": {
    keywords: ["ac", "dc", "ac dc", "alternating current", "direct current", "arus bolak balik", "arus searah", "perbedaan ac dc"],
    response: `<h3>🌀 Perbedaan AC vs DC</h3>
<h4>⚡ DC (Direct Current) — Arus Searah</h4>
<ul>
  <li>Arus mengalir dalam <strong>satu arah konstan</strong></li>
  <li>Tegangan konstan terhadap waktu</li>
  <li>Contoh sumber: baterai, panel surya, adaptor</li>
  <li>Digunakan: perangkat elektronik, motor DC, LED</li>
</ul>
<div class="formula-box">V(t) = V_DC (konstan)</div>
<h4>🌊 AC (Alternating Current) — Arus Bolak-Balik</h4>
<ul>
  <li>Arus berganti arah secara <strong>periodik (sinusoidal)</strong></li>
  <li>Tegangan berubah terhadap waktu</li>
  <li>Contoh sumber: PLN (50 Hz, 220V), generator</li>
  <li>Digunakan: transmisi daya jarak jauh, motor AC, lampu</li>
</ul>
<div class="formula-box">V(t) = Vm × sin(2πft + φ)</div>
<h4>📊 Perbandingan:</h4>
<ul>
  <li><strong>Transmisi</strong>: AC lebih efisien (dapat ditransformasi)</li>
  <li><strong>Penyimpanan</strong>: DC lebih mudah (baterai)</li>
  <li><strong>Nilai RMS AC</strong>: V_rms = Vm/√2 ≈ 0.707 × Vm</li>
</ul>
<h4>🔄 Konversi:</h4>
<ul>
  <li><strong>Rectifier</strong>: AC → DC (menggunakan dioda)</li>
  <li><strong>Inverter</strong>: DC → AC</li>
</ul>`
  },
  "resistor": {
    keywords: ["resistor", "hambatan", "kode warna", "seri", "paralel", "ohm"],
    response: `<h3>🎨 Resistor & Kode Warna</h3>
<p>Resistor adalah komponen pasif yang menghambat aliran arus listrik.</p>
<h4>📐 Rumus Dasar:</h4>
<div class="formula-box">R = V/I = ρL/A</div>
<h4>🔗 Seri vs Paralel:</h4>
<div class="formula-box">R_seri = R1 + R2 + R3 + ...</div>
<div class="formula-box">1/R_paralel = 1/R1 + 1/R2 + ...</div>
<h4>🎨 Kode Warna 4 Pita:</h4>
<ul>
  <li>Pita 1 & 2: Digit pertama & kedua</li>
  <li>Pita 3: Multiplier (pengali)</li>
  <li>Pita 4: Toleransi</li>
</ul>
<p><strong>Mnemonik:</strong> <em>"Hitam Coklat Merah Oranye Kuning Hijau Biru Ungu Abu Putih"</em></p>
<p>Nilai: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9</p>
<h4>🌡️ Koefisien Suhu:</h4>
<div class="formula-box">R(T) = R₀ × [1 + α(T - T₀)]</div>
<h4>💡 Disipasi Daya:</h4>
<div class="formula-box">P = I² × R = V²/R</div>
<p>Pilih resistor dengan rating daya minimal 2× nilai yang dihitung untuk keamanan.</p>`
  },
  "sinyal": {
    keywords: ["sinyal", "gelombang", "frekuensi", "amplitudo", "periode", "fase", "rms", "peak", "fourier"],
    response: `<h3>🌊 Analisis Sinyal & Gelombang</h3>
<h4>📊 Parameter Sinyal Sinus:</h4>
<div class="formula-box">v(t) = Vm × sin(2πft + φ)</div>
<ul>
  <li><strong>Vm</strong>: Amplitudo puncak (Volt)</li>
  <li><strong>f</strong>: Frekuensi (Hz)</li>
  <li><strong>T = 1/f</strong>: Periode (sekon)</li>
  <li><strong>φ</strong>: Sudut fase (radian/derajat)</li>
  <li><strong>ω = 2πf</strong>: Frekuensi angular (rad/s)</li>
</ul>
<h4>📏 Nilai Penting:</h4>
<div class="formula-box">V_rms = Vm / √2 ≈ 0.707 × Vm</div>
<div class="formula-box">V_rata-rata = 0.637 × Vm (untuk setengah gelombang)</div>
<h4>🎵 Jenis Gelombang:</h4>
<ul>
  <li><strong>Sinus</strong>: Gelombang dasar AC, daya PLN</li>
  <li><strong>Kotak</strong>: Clock digital, PWM</li>
  <li><strong>Segitiga</strong>: Sweep generator, PWM reference</li>
  <li><strong>Gigi Gergaji</strong>: Defleksi CRT, synthesizer</li>
</ul>
<h4>📡 Transformasi Fourier:</h4>
<p>Setiap sinyal periodik dapat didekomposisi menjadi jumlah gelombang sinus dengan frekuensi harmonik.</p>
<div class="formula-box">x(t) = Σ [An × cos(nω₀t) + Bn × sin(nω₀t)]</div>`
  },
  "digital": {
    keywords: ["digital", "logika", "gerbang", "and", "or", "not", "nand", "nor", "xor", "boolean", "flip flop", "register"],
    response: `<h3>💻 Sistem Digital & Logika</h3>
<h4>🔢 Sistem Bilangan:</h4>
<ul>
  <li><strong>Biner (base 2)</strong>: 0, 1 — digunakan di komputer</li>
  <li><strong>Desimal (base 10)</strong>: 0-9 — sistem manusia</li>
  <li><strong>Heksadesimal (base 16)</strong>: 0-9, A-F — pemrograman</li>
  <li><strong>Oktal (base 8)</strong>: 0-7</li>
</ul>
<h4>🔧 Gerbang Logika Dasar:</h4>
<ul>
  <li><strong>AND</strong>: Output 1 hanya jika SEMUA input 1</li>
  <li><strong>OR</strong>: Output 1 jika MINIMAL SATU input 1</li>
  <li><strong>NOT</strong>: Membalik output (inverter)</li>
  <li><strong>NAND</strong>: AND + NOT (universal gate)</li>
  <li><strong>NOR</strong>: OR + NOT (universal gate)</li>
  <li><strong>XOR</strong>: Output 1 jika input BERBEDA</li>
</ul>
<h4>📋 Aljabar Boolean:</h4>
<div class="formula-box">A + A' = 1 &nbsp;|&nbsp; A · A' = 0</div>
<div class="formula-box">De Morgan: (A·B)' = A' + B'</div>
<h4>🏗️ Komponen Digital:</h4>
<ul>
  <li><strong>Flip-Flop</strong>: Menyimpan 1 bit (SR, D, JK, T)</li>
  <li><strong>Register</strong>: Kumpulan flip-flop</li>
  <li><strong>Counter</strong>: Mencacah pulsa</li>
  <li><strong>Multiplexer</strong>: Selektor data</li>
</ul>`
  },
  "rlc": {
    keywords: ["rlc", "rangkaian rlc", "resonansi", "impedansi", "reaktansi", "admitansi"],
    response: `<h3>🌊 Rangkaian RLC</h3>
<p>Rangkaian RLC menggabungkan resistor (R), induktor (L), dan kapasitor (C).</p>
<h4>📐 Impedansi Total:</h4>
<div class="formula-box">Z = √(R² + (XL - XC)²)</div>
<div class="formula-box">XL = 2πfL &nbsp;|&nbsp; XC = 1/(2πfC)</div>
<h4>🎯 Frekuensi Resonansi:</h4>
<p>Saat XL = XC, rangkaian berada dalam resonansi:</p>
<div class="formula-box">f₀ = 1 / (2π√LC)</div>
<p>Pada resonansi, impedansi minimum = R (untuk seri RLC)</p>
<h4>📊 Faktor Kualitas (Q):</h4>
<div class="formula-box">Q = (1/R) × √(L/C) = f₀ / BW</div>
<h4>🔗 RLC Seri vs Paralel:</h4>
<ul>
  <li><strong>Seri</strong>: Pada resonansi, Z minimum, arus maksimum</li>
  <li><strong>Paralel</strong>: Pada resonansi, Z maksimum, arus minimum</li>
</ul>
<h4>📈 Respons Transien:</h4>
<ul>
  <li><strong>Overdamped</strong>: α > ω₀</li>
  <li><strong>Critically damped</strong>: α = ω₀</li>
  <li><strong>Underdamped</strong>: α < ω₀ (osilasi)</li>
</ul>`
  }
};

function getAIResponse(question) {
  const q = question.toLowerCase();

  // Search knowledge base
  for (const [key, data] of Object.entries(elektroKnowledge)) {
    if (data.keywords.some(kw => q.includes(kw))) {
      return data.response;
    }
  }

  // Generic electrical engineering AI responses
  if (q.includes('daya') || q.includes('power') || q.includes('watt')) {
    return `<h3>⚡ Kalkulator Daya Listrik</h3>
<p>Daya listrik adalah laju energi yang dikonsumsi atau dihasilkan dalam suatu rangkaian.</p>
<h4>📐 Rumus Daya:</h4>
<div class="formula-box">P = V × I</div>
<div class="formula-box">P = I² × R</div>
<div class="formula-box">P = V² / R</div>
<h4>⚡ Daya AC:</h4>
<ul>
  <li><strong>Daya Aktif (P)</strong>: Watt — energi yang benar-benar dikonsumsi</li>
  <li><strong>Daya Reaktif (Q)</strong>: VAR — energi tersimpan di L & C</li>
  <li><strong>Daya Semu (S)</strong>: VA — hasil kali V×I</li>
</ul>
<div class="formula-box">S² = P² + Q² &nbsp;|&nbsp; pf = P/S = cos(θ)</div>
<p>Gunakan tab <strong>Kalkulator</strong> untuk menghitung nilai daya secara otomatis! 🔧</p>`;
  }

  if (q.includes('transformator') || q.includes('trafo') || q.includes('transformer')) {
    return `<h3>🔄 Transformator</h3>
<p>Transformator adalah perangkat elektromagnetik yang mentransfer energi antara dua atau lebih rangkaian melalui induksi elektromagnetik.</p>
<h4>📐 Rumus Dasar:</h4>
<div class="formula-box">V1/V2 = N1/N2 = I2/I1</div>
<p>Dimana N adalah jumlah lilitan.</p>
<h4>🔋 Efisiensi:</h4>
<div class="formula-box">η = (P_out / P_in) × 100%</div>
<h4>🔼 Step-Up vs Step-Down:</h4>
<ul>
  <li><strong>Step-Up</strong>: N2 > N1, V2 > V1 (tegangan naik)</li>
  <li><strong>Step-Down</strong>: N2 < N1, V2 < V1 (tegangan turun)</li>
</ul>
<h4>🛠️ Aplikasi:</h4>
<ul>
  <li>Transmisi daya listrik (step-up 150kV-500kV)</li>
  <li>Distribusi (step-down 20kV)</li>
  <li>Adaptor/charger (step-down ke 5-24V)</li>
</ul>`;
  }

  if (q.includes('dioda') || q.includes('diode') || q.includes('pn junction') || q.includes('zener')) {
    return `<h3>🔦 Dioda & Junction PN</h3>
<p>Dioda adalah komponen semikonduktor dua terminal yang mengizinkan arus mengalir dalam satu arah.</p>
<h4>⚡ Karakteristik Dioda:</h4>
<ul>
  <li><strong>Forward Bias</strong>: VF ≈ 0.7V (Si), 0.3V (Ge) → arus mengalir</li>
  <li><strong>Reverse Bias</strong>: Hampir tidak ada arus (kecuali bocor)</li>
  <li><strong>Breakdown</strong>: Tegangan reverse terlalu tinggi → rusak</li>
</ul>
<div class="formula-box">I = I_s × (e^(V/VT) - 1)</div>
<h4>🔧 Jenis Dioda:</h4>
<ul>
  <li><strong>Dioda Biasa</strong>: Rectifier, perlindungan arus balik</li>
  <li><strong>Zener</strong>: Regulasi tegangan (breakdown digunakan)</li>
  <li><strong>LED</strong>: Memancarkan cahaya saat forward bias</li>
  <li><strong>Schottky</strong>: Switching cepat, VF rendah (0.2-0.4V)</li>
  <li><strong>Varactor</strong>: Kapasitansi bervariasi dengan tegangan</li>
</ul>
<h4>🔌 Aplikasi Rectifier:</h4>
<ul>
  <li>Half-wave: Efisiensi 40.6%</li>
  <li>Full-wave: Efisiensi 81.2%</li>
  <li>Bridge rectifier: 4 dioda, lebih efisien</li>
</ul>`;
  }

  if (q.includes('pwm') || q.includes('pulse width') || q.includes('duty cycle')) {
    return `<h3>📊 PWM (Pulse Width Modulation)</h3>
<p>PWM adalah teknik modulasi di mana lebar pulsa diubah untuk mengontrol daya rata-rata yang dikirim ke beban.</p>
<h4>📐 Parameter PWM:</h4>
<div class="formula-box">Duty Cycle (D) = t_on / T × 100%</div>
<div class="formula-box">V_avg = D × V_peak</div>
<ul>
  <li><strong>Frekuensi</strong>: Biasanya 1kHz - 100kHz</li>
  <li><strong>Duty Cycle</strong>: 0% (OFF total) hingga 100% (ON total)</li>
</ul>
<h4>🛠️ Aplikasi PWM:</h4>
<ul>
  <li>Kontrol kecepatan motor DC</li>
  <li>Regulasi tegangan (Buck/Boost converter)</li>
  <li>Dimmer lampu LED</li>
  <li>Audio amplifier kelas D</li>
  <li>Servo motor control</li>
</ul>
<h4>⚡ Kelebihan PWM:</h4>
<ul>
  <li>Efisiensi tinggi (minimal disipasi panas)</li>
  <li>Kontrol presisi tinggi</li>
  <li>Mudah diimplementasikan dengan mikrokontroler</li>
</ul>`;
  }

  // Default response for unknown questions
  const defaultResponses = [
    `<h3>🤖 ElektroAI - Asisten Teknik Elektro</h3>
<p>Pertanyaanmu sangat menarik! Berikut adalah topik-topik yang bisa saya bantu dalam Teknik Elektro:</p>
<h4>📚 Topik Utama:</h4>
<ul>
  <li>⚡ <strong>Rangkaian DC/AC</strong>: Hukum Ohm, KVL, KCL, Thevenin, Norton</li>
  <li>🔧 <strong>Komponen Elektronik</strong>: R, L, C, Dioda, Transistor, Op-Amp, IC</li>
  <li>💻 <strong>Elektronika Digital</strong>: Gerbang logika, Boolean, Flip-flop</li>
  <li>🌊 <strong>Sinyal & Sistem</strong>: Fourier, Laplace, filter</li>
  <li>⚡ <strong>Mesin Listrik</strong>: Motor, Generator, Transformator</li>
  <li>📡 <strong>Elektronika Daya</strong>: Rectifier, Inverter, Konverter</li>
</ul>
<p>Coba tanyakan lebih spesifik, misalnya: <em>"Jelaskan cara kerja transistor BJT"</em> atau <em>"Bagaimana menghitung impedansi RLC?"</em></p>`,
    `<h3>💡 Informasi Teknik Elektro</h3>
<p>Saya adalah AI khusus teknik elektro! Saya bisa membantu dengan:</p>
<ul>
  <li>🔬 Analisis dan perhitungan rangkaian</li>
  <li>📖 Penjelasan konsep dan teori</li>
  <li>🔧 Cara kerja komponen elektronik</li>
  <li>💻 Logika digital dan sistem digital</li>
  <li>🌊 Analisis sinyal dan sistem</li>
</ul>
<p>Gunakan juga fitur lain di menu atas:</p>
<ul>
  <li><strong>Kalkulator</strong> — Hitung nilai rangkaian otomatis</li>
  <li><strong>Logika Digital</strong> — Simulator gerbang logika</li>
  <li><strong>Sinyal</strong> — Visualisasi gelombang</li>
  <li><strong>Komponen</strong> — Ensiklopedia komponen</li>
</ul>`
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function sendMessage() {
  const input = chatInput.value.trim();
  if (!input) return;

  addMessage('user', input);
  chatInput.value = '';
  chatInput.style.height = 'auto';

  // Add to history
  const histEl = document.getElementById('chatHistory');
  const item = document.createElement('div');
  item.className = 'history-item';
  item.textContent = input.slice(0, 40) + (input.length > 40 ? '...' : '');
  histEl.insertBefore(item, histEl.firstChild);

  // Show typing
  const typingId = showTyping();

  // Simulate AI thinking delay
  const delay = 800 + Math.random() * 1000;
  setTimeout(() => {
    removeTyping(typingId);
    const response = getAIResponse(input);
    addMessage('ai', response);
  }, delay);
}

function addMessage(role, content) {
  const msg = document.createElement('div');
  msg.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'ai' ? '⚡' : '👤';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = content;

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const msg = document.createElement('div');
  msg.className = 'message ai';
  msg.id = 'typingIndicator';

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = '⚡';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return 'typingIndicator';
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function sendQuickPrompt(text) {
  chatInput.value = text;
  document.querySelector('.nav-tab[data-tab="chatbot"]').click();
  sendMessage();
}

function clearChat() {
  chatMessages.innerHTML = `<div class="welcome-msg">
    <div class="welcome-icon">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 4L36 16H28V22L40 18L46 24L40 30L28 26V32H36L24 44L12 32H20V26L8 30L2 24L8 18L20 22V16H12L24 4Z" fill="url(#wGrad2)" stroke="rgba(167,139,250,0.3)" stroke-width="0.5"/>
        <defs><linearGradient id="wGrad2" x1="2" y1="4" x2="46" y2="44"><stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#60a5fa"/></linearGradient></defs>
      </svg>
    </div>
    <h2>Chat Bersih!</h2>
    <p>Saya siap menjawab pertanyaan teknik elektro Anda.</p>
  </div>`;
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}

// ============ KALKULATOR ============
let ohmMode = 'V', powerMode = 'VI', resistorMode = 'series';

function setOhmMode(mode, btn) {
  ohmMode = mode;
  document.querySelectorAll('#ohmCard .mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const labels = { V: ['Arus (I)', 'Ampere', 'Hambatan (R)', 'Ohm (Ω)'], I: ['Tegangan (V)', 'Volt', 'Hambatan (R)', 'Ohm (Ω)'], R: ['Tegangan (V)', 'Volt', 'Arus (I)', 'Ampere'] };
  const resultLabels = { V: ['Tegangan (V)', 'Volt'], I: ['Arus (I)', 'Ampere'], R: ['Hambatan (R)', 'Ω'] };
  const l = labels[mode];
  document.getElementById('ohmInputs').innerHTML = `
    <div class="input-group"><label>${l[0]} <span class="unit">${l[1]}</span></label><input type="number" id="ohmA" placeholder="Masukkan nilai..." class="calc-input" oninput="calcOhm()"/></div>
    <div class="input-group"><label>${l[2]} <span class="unit">${l[3]}</span></label><input type="number" id="ohmB" placeholder="Masukkan nilai..." class="calc-input" oninput="calcOhm()"/></div>`;
  document.querySelector('#ohmCard .result-label').textContent = resultLabels[mode][0];
  document.querySelector('#ohmCard .result-unit').textContent = resultLabels[mode][1];
  document.getElementById('ohmResultVal').textContent = '—';
}

function calcOhm() {
  const a = parseFloat(document.getElementById('ohmA')?.value || document.getElementById('ohmI')?.value);
  const b = parseFloat(document.getElementById('ohmB')?.value || document.getElementById('ohmR')?.value);
  let result = NaN;
  if (ohmMode === 'V') {
    const I = parseFloat(document.getElementById('ohmI')?.value);
    const R = parseFloat(document.getElementById('ohmR')?.value);
    if (!isNaN(I) && !isNaN(R)) result = I * R;
  } else if (!isNaN(a) && !isNaN(b)) {
    if (ohmMode === 'I') result = a / b;
    else if (ohmMode === 'R') result = a / b;
  }
  const el = document.getElementById('ohmResultVal');
  if (!isNaN(result) && isFinite(result)) {
    el.textContent = formatNum(result);
    el.style.color = '#a78bfa';
  } else {
    el.textContent = '—';
    el.style.color = '';
  }
}

function setPowerMode(mode, btn) {
  powerMode = mode;
  document.querySelectorAll('#powerCard .mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const configs = {
    VI: [['Tegangan (V)', 'Volt', 'powerV'], ['Arus (I)', 'Ampere', 'powerI']],
    IR: [['Arus (I)', 'Ampere', 'powerI'], ['Hambatan (R)', 'Ohm (Ω)', 'powerR']],
    VR: [['Tegangan (V)', 'Volt', 'powerV'], ['Hambatan (R)', 'Ohm (Ω)', 'powerR']]
  };
  const c = configs[mode];
  document.getElementById('powerInputs').innerHTML = c.map(([l, u, id]) =>
    `<div class="input-group"><label>${l} <span class="unit">${u}</span></label><input type="number" id="${id}" placeholder="Masukkan nilai..." class="calc-input" oninput="calcPower()"/></div>`
  ).join('');
  document.getElementById('powerResultVal').textContent = '—';
  document.getElementById('powerExtra').textContent = '';
}

function calcPower() {
  let P = NaN;
  let extra = '';
  const V = parseFloat(document.getElementById('powerV')?.value);
  const I = parseFloat(document.getElementById('powerI')?.value);
  const R = parseFloat(document.getElementById('powerR')?.value);
  if (powerMode === 'VI' && !isNaN(V) && !isNaN(I)) { P = V * I; extra = `V=${V}V, I=${I}A → P = ${formatNum(V*I)}W`; }
  else if (powerMode === 'IR' && !isNaN(I) && !isNaN(R)) { P = I * I * R; extra = `I²R = ${I}² × ${R} = ${formatNum(P)}W`; }
  else if (powerMode === 'VR' && !isNaN(V) && !isNaN(R)) { P = V * V / R; extra = `V²/R = ${V}² / ${R} = ${formatNum(P)}W`; }

  const el = document.getElementById('powerResultVal');
  if (!isNaN(P) && isFinite(P)) {
    el.textContent = formatNum(P);
    el.style.color = '#60a5fa';
    document.getElementById('powerExtra').textContent = extra;
  } else { el.textContent = '—'; el.style.color = ''; document.getElementById('powerExtra').textContent = ''; }
}

function setResistorMode(mode, btn) {
  resistorMode = mode;
  document.querySelectorAll('#resistorCard .mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  calcResistor();
}

function calcResistor() {
  const vals = Array.from(document.querySelectorAll('.resistor-val')).map(i => parseFloat(i.value)).filter(v => !isNaN(v) && v > 0);
  let total = NaN;
  if (vals.length > 0) {
    if (resistorMode === 'series') total = vals.reduce((a, b) => a + b, 0);
    else total = 1 / vals.reduce((a, b) => a + 1/b, 0);
  }
  const el = document.getElementById('resistorResultVal');
  if (!isNaN(total) && isFinite(total)) { el.textContent = formatNum(total); el.style.color = '#f472b6'; }
  else { el.textContent = '—'; el.style.color = ''; }
}

function addResistor() {
  const row = document.querySelector('.resistor-row');
  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'calc-input resistor-val';
  input.placeholder = `R${row.children.length + 1} (Ω)`;
  input.addEventListener('input', calcResistor);
  row.appendChild(input);
}

function calcCapacitor() {
  const f = parseFloat(document.getElementById('capF').value);
  const C = parseFloat(document.getElementById('capC').value) * 1e-6;
  const el = document.getElementById('capResult');
  if (!isNaN(f) && !isNaN(C) && f > 0 && C > 0) {
    const Xc = 1 / (2 * Math.PI * f * C);
    el.textContent = formatNum(Xc);
    el.style.color = '#34d399';
  } else { el.textContent = '—'; el.style.color = ''; }
}

function calcInductor() {
  const f = parseFloat(document.getElementById('indF').value);
  const L = parseFloat(document.getElementById('indL').value) * 1e-3;
  const el = document.getElementById('indResult');
  if (!isNaN(f) && !isNaN(L) && f > 0 && L > 0) {
    const XL = 2 * Math.PI * f * L;
    el.textContent = formatNum(XL);
    el.style.color = '#fb923c';
  } else { el.textContent = '—'; el.style.color = ''; }
}

function calcEnergy() {
  const P = parseFloat(document.getElementById('energyP').value);
  const t = parseFloat(document.getElementById('energyT').value);
  const el = document.getElementById('energyResult');
  const extra = document.getElementById('energyExtra');
  if (!isNaN(P) && !isNaN(t) && P > 0 && t > 0) {
    const kWh = P * t / 1000;
    const joules = P * t * 3600;
    el.textContent = formatNum(kWh);
    el.style.color = '#fbbf24';
    extra.textContent = `= ${formatNum(joules)} Joule | Biaya ≈ Rp ${(kWh * 1500).toLocaleString('id-ID')} (Rp1500/kWh)`;
  } else { el.textContent = '—'; el.style.color = ''; extra.textContent = ''; }
}

const colorMap = {
  '-1': 'transparent', '0': '#000000', '1': '#8B4513', '2': '#ff0000',
  '3': '#ff8c00', '4': '#ffff00', '5': '#008000', '6': '#0000ff',
  '7': '#9400d3', '8': '#888888', '9': '#ffffff'
};

function calcColorCode() {
  const b1 = parseInt(document.getElementById('band1').value);
  const b2 = parseInt(document.getElementById('band2').value);
  const b3 = parseFloat(document.getElementById('band3').value);
  const b4 = parseFloat(document.getElementById('band4').value);

  // Update visual bands
  document.getElementById('rb1').style.background = colorMap[String(b1)] || '#555';
  document.getElementById('rb2').style.background = colorMap[String(b2)] || '#555';
  const multColors = { '1': '#000', '10': '#8B4513', '100': '#f00', '1000': '#ff8c00', '10000': '#ff0', '100000': '#008000', '1000000': '#00f', '0.1': '#ffd700', '0.01': '#c0c0c0' };
  document.getElementById('rb3').style.background = multColors[String(b3)] || '#555';
  const tolColors = { '1': '#8B4513', '2': '#f00', '0.5': '#008000', '0.25': '#00f', '0.1': '#9400d3', '5': '#ffd700', '10': '#c0c0c0', '20': '#aaa' };
  document.getElementById('rb4').style.background = tolColors[String(b4)] || '#ffd700';

  if (b1 < 0 || b2 < 0 || isNaN(b3)) {
    document.getElementById('colorResult').textContent = '—';
    document.getElementById('colorExtra').textContent = '';
    return;
  }

  const value = (b1 * 10 + b2) * b3;
  const el = document.getElementById('colorResult');
  const unit = document.getElementById('colorUnit');
  const extra = document.getElementById('colorExtra');

  let displayVal = value, displayUnit = 'Ω';
  if (value >= 1e6) { displayVal = value / 1e6; displayUnit = 'MΩ'; }
  else if (value >= 1e3) { displayVal = value / 1e3; displayUnit = 'kΩ'; }

  el.textContent = formatNum(displayVal);
  unit.textContent = displayUnit;
  el.style.color = '#a78bfa';

  const min = value * (1 - b4 / 100);
  const max = value * (1 + b4 / 100);
  extra.textContent = `Toleransi ±${b4}% → Range: ${formatNum(min)}Ω – ${formatNum(max)}Ω`;
}

function formatNum(n) {
  if (isNaN(n) || !isFinite(n)) return '—';
  if (Math.abs(n) >= 1e9) return (n / 1e9).toPrecision(4) + 'G';
  if (Math.abs(n) >= 1e6) return (n / 1e6).toPrecision(4) + 'M';
  if (Math.abs(n) >= 1e3) return (n / 1e3).toPrecision(4) + 'k';
  if (Math.abs(n) < 0.001) return (n * 1e6).toPrecision(4) + 'µ';
  if (Math.abs(n) < 1) return n.toPrecision(4);
  return parseFloat(n.toPrecision(6)).toString();
}

// ============ LOGIC GATES ============
let selectedGate = 'AND';
let inputValues = { A: 0, B: 0 };

const gateData = {
  AND: {
    desc: 'Output = 1 hanya jika SEMUA input bernilai 1. Simbol: A · B',
    inputs: ['A', 'B'],
    fn: (a, b) => a & b,
    svg: `<rect x="10" y="20" width="60" height="40" rx="20" ry="20" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="35" x2="10" y2="35" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="45" x2="10" y2="45" stroke="#60a5fa" stroke-width="2"/>
          <line x1="70" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="35" y="45" text-anchor="middle" fill="#a78bfa" font-size="12" font-family="monospace">AND</text>`
  },
  OR: {
    desc: 'Output = 1 jika MINIMAL SATU input bernilai 1. Simbol: A + B',
    inputs: ['A', 'B'],
    fn: (a, b) => a | b,
    svg: `<path d="M10 20 Q30 20 70 40 Q30 60 10 60 Q25 40 10 20Z" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="32" x2="18" y2="32" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="48" x2="18" y2="48" stroke="#60a5fa" stroke-width="2"/>
          <line x1="70" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="35" y="45" text-anchor="middle" fill="#a78bfa" font-size="12" font-family="monospace">OR</text>`
  },
  NOT: {
    desc: 'Output = kebalikan dari input. Simbol: A\' atau Ā',
    inputs: ['A'],
    fn: (a) => a ^ 1,
    svg: `<polygon points="10,20 60,40 10,60" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="65" cy="40" r="5" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="40" x2="10" y2="40" stroke="#60a5fa" stroke-width="2"/>
          <line x1="70" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="30" y="45" text-anchor="middle" fill="#a78bfa" font-size="12" font-family="monospace">NOT</text>`
  },
  NAND: {
    desc: 'Kebalikan AND. Output = 0 hanya jika SEMUA input bernilai 1. Simbol: (A·B)\'',
    inputs: ['A', 'B'],
    fn: (a, b) => (a & b) ^ 1,
    svg: `<rect x="10" y="20" width="55" height="40" rx="20" ry="20" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="70" cy="40" r="5" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="35" x2="10" y2="35" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="45" x2="10" y2="45" stroke="#60a5fa" stroke-width="2"/>
          <line x1="75" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="37" y="45" text-anchor="middle" fill="#a78bfa" font-size="11" font-family="monospace">NAND</text>`
  },
  NOR: {
    desc: 'Kebalikan OR. Output = 1 hanya jika SEMUA input bernilai 0. Simbol: (A+B)\'',
    inputs: ['A', 'B'],
    fn: (a, b) => (a | b) ^ 1,
    svg: `<path d="M10 20 Q25 20 62 40 Q25 60 10 60 Q22 40 10 20Z" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="67" cy="40" r="5" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="32" x2="18" y2="32" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="48" x2="18" y2="48" stroke="#60a5fa" stroke-width="2"/>
          <line x1="72" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="35" y="45" text-anchor="middle" fill="#a78bfa" font-size="11" font-family="monospace">NOR</text>`
  },
  XOR: {
    desc: 'Output = 1 jika input BERBEDA. Simbol: A ⊕ B',
    inputs: ['A', 'B'],
    fn: (a, b) => a ^ b,
    svg: `<path d="M15 20 Q30 20 70 40 Q30 60 15 60 Q28 40 15 20Z" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <path d="M8 20 Q20 40 8 60" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="32" x2="20" y2="32" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="48" x2="20" y2="48" stroke="#60a5fa" stroke-width="2"/>
          <line x1="70" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="40" y="45" text-anchor="middle" fill="#a78bfa" font-size="11" font-family="monospace">XOR</text>`
  },
  XNOR: {
    desc: 'Kebalikan XOR. Output = 1 jika input SAMA. Simbol: (A⊕B)\'',
    inputs: ['A', 'B'],
    fn: (a, b) => (a ^ b) ^ 1,
    svg: `<path d="M15 20 Q28 20 63 40 Q28 60 15 60 Q27 40 15 20Z" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <path d="M8 20 Q20 40 8 60" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="68" cy="40" r="5" fill="none" stroke="#a78bfa" stroke-width="2"/>
          <line x1="0" y1="32" x2="20" y2="32" stroke="#60a5fa" stroke-width="2"/>
          <line x1="0" y1="48" x2="20" y2="48" stroke="#60a5fa" stroke-width="2"/>
          <line x1="73" y1="40" x2="80" y2="40" stroke="#34d399" stroke-width="2"/>
          <text x="37" y="45" text-anchor="middle" fill="#a78bfa" font-size="10" font-family="monospace">XNOR</text>`
  }
};

function selectGate(gateName, btn) {
  selectedGate = gateName;
  document.querySelectorAll('.gate-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else document.getElementById(`gate${gateName}`)?.classList.add('active');

  const gate = gateData[gateName];
  document.getElementById('gateSVG').innerHTML = gate.svg;
  document.getElementById('gateDescription').innerHTML = gate.desc;

  // Render inputs
  inputValues = {};
  gate.inputs.forEach(i => inputValues[i] = 0);

  const container = document.getElementById('logicInputs');
  container.innerHTML = '<h3>Input</h3>';
  gate.inputs.forEach(inp => {
    const row = document.createElement('div');
    row.className = 'input-toggle';
    row.innerHTML = `<span style="font-family:'JetBrains Mono',monospace;font-weight:700;color:var(--secondary)">${inp} = <span id="val${inp}">0</span></span>
      <div class="toggle-switch" id="toggle${inp}" onclick="toggleInput('${inp}')"></div>`;
    container.appendChild(row);
  });

  updateGateOutput();
  generateTruthTable(gateName);
}

function toggleInput(inp) {
  inputValues[inp] ^= 1;
  document.getElementById(`val${inp}`).textContent = inputValues[inp];
  const sw = document.getElementById(`toggle${inp}`);
  sw.classList.toggle('on', inputValues[inp] === 1);
  updateGateOutput();
}

function updateGateOutput() {
  const gate = gateData[selectedGate];
  const args = gate.inputs.map(i => inputValues[i]);
  const output = gate.fn(...args);

  const circle = document.getElementById('outputCircle');
  const val = document.getElementById('outputVal');
  const label = document.getElementById('outputLabel');

  val.textContent = output;
  circle.className = 'output-circle ' + (output === 1 ? 'high' : 'low');
  label.textContent = output === 1 ? '🟢 HIGH — Tegangan Tinggi (Logic 1)' : '🔴 LOW — Tegangan Rendah (Logic 0)';
}

function generateTruthTable(gateName) {
  const gate = gateData[gateName];
  const n = gate.inputs.length;
  const rows = Math.pow(2, n);
  let html = '<table class="truth-table"><thead><tr>';
  gate.inputs.forEach(i => html += `<th>${i}</th>`);
  html += `<th>Output</th></tr></thead><tbody>`;

  for (let r = 0; r < rows; r++) {
    html += '<tr>';
    const args = gate.inputs.map((_, idx) => (r >> (n - 1 - idx)) & 1);
    args.forEach(v => html += `<td class="val-${v}">${v}</td>`);
    const out = gate.fn(...args);
    html += `<td class="val-${out}">${out}</td></tr>`;
  }
  html += '</tbody></table>';
  document.getElementById('truthTableContainer').innerHTML = html;
}

// Boolean Expression Evaluator
document.getElementById('boolExpr').addEventListener('input', function () {
  const vars = [...new Set(this.value.match(/\b[A-Z]\b/g) || [])].sort();
  const container = document.getElementById('boolVarInputs');
  container.innerHTML = '';
  vars.forEach(v => {
    const d = document.createElement('div');
    d.className = 'bool-var-toggle';
    d.innerHTML = `${v}:<div class="toggle-switch" id="boolToggle${v}" onclick="toggleBoolVar('${v}')"><span></span></div><span id="boolVal${v}" style="font-family:monospace;font-size:0.8rem;color:var(--danger)">0</span>`;
    container.appendChild(d);
  });
});

const boolVars = {};
function toggleBoolVar(v) {
  boolVars[v] = boolVars[v] ? 0 : 1;
  document.getElementById(`boolVal${v}`).textContent = boolVars[v];
  document.getElementById(`boolVal${v}`).style.color = boolVars[v] ? 'var(--success)' : 'var(--danger)';
  document.getElementById(`boolToggle${v}`).classList.toggle('on', boolVars[v] === 1);
}

function evalExpression() {
  const expr = document.getElementById('boolExpr').value.trim();
  if (!expr) return;
  try {
    let jsExpr = expr.toUpperCase()
      .replace(/\bAND\b/g, '&').replace(/\bOR\b/g, '|')
      .replace(/\bNOT\b\s+/g, '!').replace(/\bNAND\b/g, 'NAND_OP')
      .replace(/\bNOR\b/g, 'NOR_OP').replace(/\bXOR\b/g, '^')
      .replace(/\bXNOR\b/g, 'XNOR_OP');

    const vars = [...new Set(expr.match(/\b[A-Z]\b/g) || [])];
    vars.forEach(v => { jsExpr = jsExpr.replace(new RegExp(`\\b${v}\\b`, 'g'), String(boolVars[v] || 0)); });

    jsExpr = jsExpr.replace(/NAND_OP\(([^)]+)\)/g, (_, a) => `(!(${a}))`);
    jsExpr = jsExpr.replace(/NOR_OP\(([^)]+)\)/g, (_, a) => `(!(${a}))`);
    jsExpr = jsExpr.replace(/XNOR_OP\(([^)]+)\)/g, (_, a) => `(!((${a})))`);

    const result = eval(jsExpr) ? 1 : 0;
    document.getElementById('expressionResult').innerHTML =
      `<span style="color:var(--text-muted)">Hasil: </span><span style="color:${result ? 'var(--success)' : 'var(--danger)'};font-weight:700;font-size:1.1rem">${result}</span> <span style="color:var(--text-muted)">(${result ? 'TRUE / HIGH' : 'FALSE / LOW'})</span>`;
  } catch (e) {
    document.getElementById('expressionResult').innerHTML = `<span style="color:var(--danger)">⚠️ Ekspresi tidak valid. Periksa sintaks.</span>`;
  }
}

// ============ SIGNAL VISUALIZER ============
let waveType = 'sine';
let animId = null;

function setWave(type, btn) {
  waveType = type;
  document.querySelectorAll('.wave-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  drawSignal();
}

function updateSignal() {
  const amp = parseFloat(document.getElementById('amplitude').value);
  const freq = parseFloat(document.getElementById('frequency').value);
  const phase = parseFloat(document.getElementById('phase').value);
  const dc = parseFloat(document.getElementById('dcOffset').value);

  document.getElementById('ampVal').textContent = amp.toFixed(2);
  document.getElementById('freqVal').textContent = freq.toFixed(1);
  document.getElementById('phaseVal').textContent = phase.toFixed(0) + '°';
  document.getElementById('dcVal').textContent = dc.toFixed(2);

  const T = (1 / freq).toFixed(3);
  const omega = (2 * Math.PI * freq).toFixed(2);
  document.getElementById('sigPeriod').textContent = T + ' s';
  document.getElementById('sigOmega').textContent = omega + ' rad/s';

  let rms;
  if (waveType === 'sine') rms = amp / Math.sqrt(2);
  else if (waveType === 'square') rms = amp;
  else if (waveType === 'triangle') rms = amp / Math.sqrt(3);
  else rms = amp / Math.sqrt(3);
  document.getElementById('sigRMS').textContent = rms.toFixed(3);
  document.getElementById('sigPP').textContent = (2 * amp).toFixed(2);

  drawSignal();
}

let animOffset = 0;
function drawSignal() {
  const canvas = document.getElementById('signalCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const amp = parseFloat(document.getElementById('amplitude')?.value || 0.8);
  const freq = parseFloat(document.getElementById('frequency')?.value || 1);
  const phaseRad = (parseFloat(document.getElementById('phase')?.value || 0)) * Math.PI / 180;
  const dc = parseFloat(document.getElementById('dcOffset')?.value || 0);

  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, 0, W, H);

  // Grid
  ctx.strokeStyle = 'rgba(167,139,250,0.1)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += W / 8) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += H / 6) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  // Center axis
  ctx.strokeStyle = 'rgba(167,139,250,0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(40, H); ctx.stroke();

  // Signal
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#a78bfa');
  grad.addColorStop(0.5, '#60a5fa');
  grad.addColorStop(1, '#a78bfa');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#a78bfa';
  ctx.shadowBlur = 6;

  ctx.beginPath();
  const maxAmp = H * 0.42;
  const midY = H / 2 - dc * maxAmp;

  for (let px = 0; px <= W; px++) {
    const t = (px / W) * 4;
    const angle = 2 * Math.PI * freq * t + phaseRad;
    let y;
    if (waveType === 'sine') y = Math.sin(angle);
    else if (waveType === 'square') y = Math.sign(Math.sin(angle));
    else if (waveType === 'triangle') y = (2 / Math.PI) * Math.asin(Math.sin(angle));
    else { const mod = ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); y = (mod / Math.PI) - 1; }

    const screenY = midY - y * amp * maxAmp;
    if (px === 0) ctx.moveTo(px, screenY);
    else ctx.lineTo(px, screenY);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Amplitude markers
  ctx.fillStyle = 'rgba(167,139,250,0.6)';
  ctx.font = '11px JetBrains Mono, monospace';
  ctx.fillText(`+${amp}`, 4, midY - amp * maxAmp + 4);
  ctx.fillText(`-${amp}`, 4, midY + amp * maxAmp + 4);
  ctx.fillText('0', 4, midY + 4);
}

// ============ COMPONENTS DATABASE ============
const components = [
  { name: 'Resistor', icon: '🔌', short: 'Komponen dasar yang menghambat arus listrik sesuai hukum Ohm.', category: 'pasif', symbol: 'R', unit: 'Ω (Ohm)', formula: 'V = I × R | P = I²R', apps: ['Pembatas arus', 'Pembagi tegangan', 'Pull-up/Pull-down', 'Filter RC', 'Proteksi komponen'], specs: [{l:'Rentang nilai',v:'0.1Ω - 10MΩ'},{l:'Rating daya',v:'1/8W - 100W'},{l:'Toleransi',v:'±0.1% - ±20%'},{l:'Material',v:'Carbon, Metal Film, Wire-wound'}], desc: 'Resistor adalah komponen pasif dua terminal yang mengimplementasikan hambatan listrik sebagai elemen rangkaian. Resistor mengurangi aliran arus dan menurunkan level tegangan dalam rangkaian. Resistor yang ideal berperilaku sesuai Hukum Ohm: tegangan di seluruh terminal adalah produk dari arus yang mengalir dan nilainya.' },
  { name: 'Kapasitor', icon: '⚡', short: 'Menyimpan dan melepaskan energi dalam medan listrik (electric field).', category: 'pasif', symbol: 'C', unit: 'F (Farad)', formula: 'Q = CV | Xc = 1/(2πfC)', apps: ['Filter sinyal', 'Decoupling power supply', 'Coupling AC', 'Timing circuit', 'Penyimpan energi'], specs: [{l:'Rentang nilai',v:'1pF - 10,000µF'},{l:'Tegangan kerja',v:'5V - 1000V'},{l:'Toleransi',v:'±5% - ±20%'},{l:'Jenis',v:'Keramik, Elektrolitik, Film, Tantalum'}], desc: 'Kapasitor adalah perangkat penyimpan energi yang menyimpan energi listrik dalam medan listrik. Terdiri dari dua pelat konduktor yang dipisahkan oleh bahan dielektrik. Kapasitor menolak perubahan tegangan secara tiba-tiba dan membiarkan arus AC mengalir sambil memblokir arus DC.' },
  { name: 'Induktor', icon: '🔁', short: 'Menyimpan energi dalam medan magnet ketika arus mengalir melaluinya.', category: 'pasif', symbol: 'L', unit: 'H (Henry)', formula: 'V = L×dI/dt | XL = 2πfL', apps: ['Filter frekuensi', 'Transformator', 'DC-DC Converter', 'Tuning RF', 'Choke'], specs: [{l:'Rentang nilai',v:'1nH - 100H'},{l:'Arus maksimum',v:'10mA - 100A'},{l:'Frekuensi kerja',v:'DC - GHz'},{l:'Material inti',v:'Udara, Ferrit, Besi'}], desc: 'Induktor adalah komponen pasif yang menyimpan energi dalam bentuk medan magnet ketika arus listrik mengalir melaluinya. Induktor menolak perubahan arus secara tiba-tiba. Karakteristik penting: impedansinya meningkat seiring frekuensi, berbanding terbalik dengan kapasitor.' },
  { name: 'Dioda', icon: '🔦', short: 'Semikonduktor yang mengizinkan arus mengalir hanya dalam satu arah.', category: 'aktif', symbol: 'D', unit: 'V_F (Volt Forward)', formula: 'I = Is(e^(V/VT) - 1)', apps: ['Rectifier AC ke DC', 'Clipper/Clamper', 'Perlindungan polaritas', 'Detektor sinyal RF'], specs: [{l:'Tegangan maju',v:'0.3V (Ge) / 0.7V (Si)'},{l:'Tegangan breakdown',v:'20V - 1000V+'},{l:'Arus maksimum',v:'1mA - 100A'},{l:'Jenis umum',v:'1N4001, 1N4148, Zener, Schottky'}], desc: 'Dioda adalah komponen semikonduktor dua terminal yang bertindak sebagai katup satu arah untuk arus listrik. Dioda memiliki kondisi forward bias (arus mengalir, VF ≈ 0.7V untuk Si) dan reverse bias (arus hampir tidak mengalir). Dioda Zener digunakan untuk regulasi tegangan karena memiliki tegangan breakdown yang terkontrol.' },
  { name: 'Transistor BJT', icon: '📡', short: 'Transistor bipolar untuk penguat sinyal dan saklar elektronik.', category: 'aktif', symbol: 'Q', unit: 'β (hFE)', formula: 'IC = β×IB | IE = IC + IB', apps: ['Penguat audio', 'Saklar digital', 'Osilator', 'Regulasi tegangan', 'Driver motor'], specs: [{l:'Penguatan (β)',v:'50 - 500'},{l:'Tegangan VCE max',v:'30V - 1000V'},{l:'Arus IC max',v:'100mA - 100A'},{l:'Jenis populer',v:'BC547, 2N2222, TIP31, BD139'}], desc: 'BJT adalah transistor tiga terminal yang menggunakan injeksi minority carrier untuk operasinya. Memiliki tiga terminal: Base (B), Collector (C), dan Emitter (E). Arus kecil di Base mengontrol arus besar di Collector. Tersedia dalam tipe NPN dan PNP.' },
  { name: 'MOSFET', icon: '💡', short: 'Transistor efek medan yang dikontrol oleh tegangan, efisiensi tinggi.', category: 'aktif', symbol: 'M', unit: 'VGS (Volt)', formula: 'ID = k(VGS-Vth)²/2', apps: ['CMOS digital logic', 'Motor driver', 'DC-DC converter', 'RF amplifier', 'Power switching'], specs: [{l:'Vth (threshold)',v:'1V - 5V'},{l:'VDS max',v:'20V - 1000V'},{l:'RDS(on)',v:'1mΩ - 100Ω'},{l:'Jenis populer',v:'IRF540, 2N7000, BS170, IRFZ44N'}], desc: 'MOSFET adalah FET yang dikontrol oleh tegangan pada gate yang terisolasi oleh lapisan oksida tipis. Karena input impedansi sangat tinggi, gate hampir tidak mengambil arus. MOSFET sangat populer untuk switching karena efisiensi tinggi, kecepatan switching cepat, dan kemampuan paralel.' },
  { name: 'Op-Amp', icon: '🔬', short: 'Penguat diferensial serbaguna dengan penguatan sangat tinggi.', category: 'ic', symbol: 'U', unit: 'Av (Gain)', formula: 'Av = -Rf/Rin (inverting)', apps: ['Penguat instrumentasi', 'Filter aktif', 'Komparator', 'Integrator/Differentiator', 'Osilator'], specs: [{l:'CMRR',v:'80 - 120 dB'},{l:'Input impedansi',v:'1MΩ - 10TΩ'},{l:'Slew Rate',v:'0.5 - 100 V/µs'},{l:'IC populer',v:'LM741, LM358, TL071, LM324'}], desc: 'Op-Amp (Operational Amplifier) adalah penguat diferensial DC-coupled dengan penguatan loop terbuka sangat tinggi (biasanya 100,000+). Dengan umpan balik (feedback) eksternal, berbagai fungsi dapat diimplementasikan: inverting/non-inverting amp, integrator, differentiator, comparator, summing amp, dan filter aktif.' },
  { name: 'Timer 555', icon: '⏱️', short: 'IC timer serbaguna untuk menghasilkan sinyal timing dan PWM.', category: 'ic', symbol: 'U555', unit: 'f/t', formula: 'f = 1.44/((R1+2R2)×C)', apps: ['Osilator/clock generator', 'Timer monostable', 'PWM generator', 'LED flasher', 'Tone generator'], specs: [{l:'Supply voltage',v:'5V - 15V'},{l:'Output current max',v:'200mA'},{l:'Frekuensi max',v:'300kHz - 1MHz'},{l:'Mode',v:'Astable, Monostable'}], desc: 'IC 555 adalah salah satu IC yang paling banyak digunakan dalam sejarah elektronika. Dapat beroperasi dalam dua mode: monostable (one-shot timer) untuk menghasilkan pulsa tunggal, dan astable (free-running oscillator) untuk menghasilkan gelombang kotak periodik. IC 555 murah, mudah digunakan, dan sangat serbaguna.' },
  { name: 'Arduino (ATmega328)', icon: '🤖', short: 'Mikrokontroler populer untuk prototyping dan embedded system.', category: 'ic', symbol: 'µC', unit: 'Program', formula: 'f_clk = 16 MHz', apps: ['IoT sensor', 'Robot kontrol', 'Otomasi rumah', 'Pengukuran data', 'Pembelajaran embedded'], specs: [{l:'CPU',v:'8-bit ATmega328P'},{l:'Clock',v:'16 MHz'},{l:'Flash',v:'32 KB'},{l:'GPIO',v:'14 Digital, 6 PWM, 6 Analog'}], desc: 'Arduino berbasis ATmega328P adalah mikrokontroler 8-bit yang paling populer untuk pembelajaran dan prototyping. Dilengkapi dengan berbagai peripheral: GPIO, ADC 10-bit, UART, I2C, SPI, Timer PWM. Arduino IDE memudahkan pemrograman dalam bahasa C/C++ yang disederhanakan.' },
  { name: 'Baterai', icon: '🔋', short: 'Sumber energi DC yang mengkonversi energi kimia menjadi listrik.', category: 'sumber', symbol: 'BAT', unit: 'V / Ah', formula: 'E = V × Ah (Wh)', apps: ['Perangkat portable', 'UPS backup', 'Kendaraan elektrik', 'Sistem surya', 'Power bank'], specs: [{l:'Tegangan sel',v:'1.2V (NiMH) / 3.7V (Li-Ion) / 1.5V (Alkali)'},{l:'Kapasitas',v:'100mAh - 100Ah'},{l:'Siklus charging',v:'300 - 2000 siklus'},{l:'Suhu operasi',v:'-20°C hingga 60°C'}], desc: 'Baterai mengkonversi energi kimia menjadi energi listrik melalui reaksi elektrokimia. Jenis utama: Li-Ion (energi tinggi, ringan), NiMH (lebih aman), Lead-acid (murah, berat, untuk mobil/UPS), LiFePO4 (siklus panjang, aman untuk EV). Parameter penting: kapasitas (Ah), C-rate, kedalaman discharge (DoD).' },
  { name: 'Transformator', icon: '🔄', short: 'Mentransfer energi antara rangkaian dengan level tegangan berbeda.', category: 'pasif', symbol: 'T', unit: 'N (rasio lilitan)', formula: 'V1/V2 = N1/N2', apps: ['Step-up/Step-down tegangan', 'Isolasi galvanik', 'Matching impedansi', 'Power supply', 'Transmisi daya'], specs: [{l:'Efisiensi',v:'95% - 99.5%'},{l:'Frekuensi',v:'50/60 Hz (trafo daya)'},{l:'Regulasi tegangan',v:'1% - 10%'},{l:'Pendinginan',v:'Udara / Minyak'}], desc: 'Transformator beroperasi berdasarkan prinsip induksi elektromagnetik mutual. Terdiri dari dua atau lebih kumparan yang terhubung secara magnetik melalui inti besi. Hanya bekerja dengan AC. Efisiensi sangat tinggi sehingga menjadi komponen kunci dalam transmisi daya listrik jarak jauh.' },
  { name: 'LED', icon: '💡', short: 'Light Emitting Diode — dioda yang memancarkan cahaya saat dialiri arus.', category: 'aktif', symbol: 'LED', unit: 'mA forward', formula: 'R = (Vsupply - VF) / IF', apps: ['Indikator status', 'Backlight display', 'Lampu penerangan', 'Komunikasi optis', 'Dekorasi'], specs: [{l:'Tegangan maju',v:'1.8V (merah) - 3.5V (biru/putih)'},{l:'Arus forward',v:'10mA - 30mA'},{l:'Efisiensi',v:'50-200 lm/W (high-power)'},{l:'Umur pakai',v:'25,000 - 100,000 jam'}], desc: 'LED adalah semikonduktor yang memancarkan cahaya incoherent ketika dialiri arus dalam arah forward. Warna cahaya tergantung material semikonduktor: Merah (GaAs), Kuning/Hijau (GaP), Biru/Putih (GaN). LED memerlukan resistor pembatas arus untuk mencegah kerusakan. Sangat efisien dibanding lampu pijar.' }
];

let currentCategory = 'all';

function renderComponents() {
  const grid = document.getElementById('componentsGrid');
  const search = document.getElementById('compSearch').value.toLowerCase();
  const filtered = components.filter(c => {
    const matchCat = currentCategory === 'all' || c.category === currentCategory;
    const matchSearch = c.name.toLowerCase().includes(search) || c.short.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  grid.innerHTML = filtered.map((c, i) => `
    <div class="component-card" onclick="openModal(${i})" id="comp-${i}" style="animation-delay:${i * 0.05}s">
      <span class="comp-card-icon">${c.icon}</span>
      <div class="comp-card-name">${c.name}</div>
      <div class="comp-card-short">${c.short}</div>
      <span class="comp-card-category category-${c.category}">${c.category.toUpperCase()}</span>
    </div>`).join('');
}

function filterComponents() { renderComponents(); }

function filterByCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderComponents();
}

function openModal(idx) {
  const c = components[idx];
  const modal = document.getElementById('compModal');
  document.getElementById('modalContent').innerHTML = `
    <button class="modal-close" onclick="closeModal()">×</button>
    <div class="modal-header">
      <div class="modal-icon">${c.icon}</div>
      <div class="modal-title">${c.name}</div>
      <div class="modal-subtitle">Simbol: ${c.symbol} | Satuan: ${c.unit} | 
        <span class="comp-card-category category-${c.category}" style="font-size:0.7rem">${c.category.toUpperCase()}</span>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Deskripsi</div>
      <p>${c.desc}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Rumus Utama</div>
      <div class="modal-formula">${c.formula}</div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Spesifikasi</div>
      <div class="modal-specs">
        ${c.specs.map(s => `<div class="spec-item"><div class="spec-label">${s.l}</div><div class="spec-value">${s.v}</div></div>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Aplikasi</div>
      <div class="modal-apps">
        ${c.apps.map(a => `<span class="app-chip">${a}</span>`).join('')}
      </div>
    </div>`;
  modal.classList.add('open');
}

function closeModal() {
  document.getElementById('compModal').classList.remove('open');
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ============ INIT ============
window.addEventListener('load', () => {
  drawSignal();
  document.getElementById('amplitude').addEventListener('input', updateSignal);
  document.getElementById('frequency').addEventListener('input', updateSignal);
  document.getElementById('phase').addEventListener('input', updateSignal);
  document.getElementById('dcOffset').addEventListener('input', updateSignal);
  updateSignal();
});
