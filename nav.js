document.addEventListener("DOMContentLoaded", function () {

  const nav = document.createElement("div");

  nav.innerHTML = `
    <style>
      .main-nav {
        background: #075e54;
        color: white;
        padding: 12px 15px;
        position: sticky;
        top: 0;
        z-index: 9999;
        box-shadow: 0 2px 10px rgba(0,0,0,.15);
      }

      .nav-inner {
        max-width: 1100px;
        margin: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .nav-logo {
        color: white;
        text-decoration: none;
        font-weight: bold;
        font-size: 17px;
        white-space: nowrap;
      }

      .nav-links {
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
        justify-content: center;
      }

      .nav-links a {
        color: white;
        text-decoration: none;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 14px;
      }

      .nav-links a:hover {
        background: rgba(255,255,255,.15);
      }

      .nav-menu {
        display: none;
        border: 0;
        background: transparent;
        color: white;
        font-size: 25px;
        cursor: pointer;
      }

      @media(max-width:700px) {

        .nav-inner {
          display: block;
        }

        .nav-logo-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-menu {
          display: block;
        }

        .nav-links {
          display: none;
          flex-direction: column;
          margin-top: 10px;
        }

        .nav-links.show {
          display: flex;
        }

        .nav-links a {
          background: rgba(255,255,255,.08);
          text-align: center;
          padding: 11px;
        }
      }
    </style>

    <nav class="main-nav">

      <div class="nav-inner">

        <div class="nav-logo-row">

          <a class="nav-logo" href="index.html">
            رِفَاقُ زَادِ المُفَسِّرِينَ
          </a>

          <button
            class="nav-menu"
            onclick="toggleNav()">
            ☰
          </button>

        </div>

        <div class="nav-links" id="navLinks">

          <a href="index.html">
            🏠 الرئيسية
          </a>

          <a href="dashboard.html">
            📊 الرئيسية الداخلية
          </a>

          <a href="quran.html">
            📖 القرآن
          </a>

          <a href="tafsir.html">
            📚 التفسير
          </a>

          <a href="quiz.html">
            📝 الاختبارات
          </a>

          <a href="attendance.html">
            ✅ الحضور
          </a>

          <a href="voice.html">
            🎙️ الصوت
          </a>

          <a href="announcements.html">
            📢 الإعلانات
          </a>

          <a href="feedback.html">
            💬 الملاحظات
          </a>

          <a href="profile.html">
            👤 الملف الشخصي
          </a>

          <a href="settings.html">
            ⚙️ الإعدادات
          </a>

        </div>

      </div>

    </nav>
  `;

  document.body.prepend(nav);

});


function toggleNav() {

  const links =
    document.getElementById("navLinks");

  if (links) {
    links.classList.toggle("show");
  }

}
