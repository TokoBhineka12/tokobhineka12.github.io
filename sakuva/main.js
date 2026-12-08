// Landing Sakuva. Tanpa pelacak pihak ketiga.
(() => {
  // Tautan unduhan diisi saat rilis (APK_URL dan SHA256_APK diganti). Selama belum diisi, tombol tidak
  // mengarah ke mana pun agar tidak ada unduhan dari sumber yang salah.
  const apk = document.getElementById("apk");
  const url = apk?.dataset.apk ?? "";
  if (url.startsWith("https://")) {
    apk.href = url;
    apk.setAttribute("download", "");
  } else if (apk) {
    apk.textContent = "APK segera tersedia";
    apk.setAttribute("aria-disabled", "true");
    apk.addEventListener("click", (e) => e.preventDefault());
    const sha = document.getElementById("sha");
    if (sha && sha.textContent === "SHA256_APK") sha.textContent = "diumumkan bersama tombol unduh";
  }

  // Datang dari halaman bio dengan ?paket=bulan|tahun: tandai paket itu lalu gulir ke harga.
  const plan = new URLSearchParams(location.search).get("paket");
  const card = plan ? document.querySelector(`.price[data-plan="${plan === "bulan" ? "bulan" : "tahun"}"]`) : null;
  if (card) {
    card.classList.add("chosen");
    requestAnimationFrame(() => document.getElementById("harga")?.scrollIntoView());
  }

  // Tombol melayang di HP: sembunyikan saat hero, harga, atau cara pasang sedang terlihat.
  const sticky = document.getElementById("sticky");
  const watched = [".hero", "#harga", "#pasang", ".closing"].map((s) => document.querySelector(s)).filter(Boolean);
  if (sticky && "IntersectionObserver" in window) {
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      sticky.classList.toggle("hide", visible.size > 0);
    }, { threshold: 0.15 });
    watched.forEach((el) => io.observe(el));
  }
})();
