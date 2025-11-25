 const toggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });


  //Script Tema + Animasi 
  
  document.addEventListener("DOMContentLoaded", () => {
    // Jalankan animasi saat halaman siap
    document.body.classList.add("ready");

    // Ambil tema terakhir dari localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      document.body.classList.add(savedTheme);

      // aktifkan tombol sesuai tema tersimpan
      const activeBtn = document.querySelector(
        `.theme[data-theme="${savedTheme.replace('-theme', '').replace('-mode', '')}"]`
      );
      if (activeBtn) activeBtn.classList.add("active");
    }

    // Event klik tombol tema
    const buttons = document.querySelectorAll(".theme");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        document.body.classList.remove("blue-theme", "green-theme", "dark-mode");

        const theme = btn.dataset.theme;
        if (theme === "blue") document.body.classList.add("blue-theme");
        else if (theme === "green") document.body.classList.add("green-theme");
        else if (theme === "dark") document.body.classList.add("dark-mode");

        // Simpan tema ke localStorage
        const className =
          theme === "blue" ? "blue-theme" :
          theme === "green" ? "green-theme" :
          theme === "dark" ? "dark-mode" :
          "default";
        localStorage.setItem("theme", className);
      });
    });
  });
  