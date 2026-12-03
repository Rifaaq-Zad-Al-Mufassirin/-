document.addEventListener("DOMContentLoaded", function () {

  const nav = document.createElement("div");

  nav.innerHTML = `
    <style>
      .rifaaq-nav{
        background:#075e54;
        color:white;
        padding:12px;
        position:sticky;
        top:0;
        z-index:99999;
        box-shadow:0 2px 10px rgba(0,0,0,.2);
        font-family:Arial,sans-serif;
      }

      .rifaaq-inner{
        max-width:1100px;
        margin:auto;
      }

      .rifaaq-top{
        display:flex;
        justify-content:space-between;
        align-items:center;
      }

      .rifaaq-logo{
        color:white;
        text-decoration:none;
        font-weight:bold;
        font-size:17px;
      }

      .rifaaq-menu{
        display:none;
        background:none;
        border:0;
        color:white;
        font-size:25px;
      }

      .rifaaq-links{
        display:flex;
        justify-content:center;
        flex-wrap:wrap;
        gap:5px;
        margin-top:10px;
      }

      .rifaaq-links a{
        color:white;
        text-decoration:none;
        padding:9px 11px;
        border-radius:8px;
        font-size:14px;
      }

      .rifaaq-links a:hover{
        background:rgba(255,255,255,.18);
      }

      @media(max-width:700px){
        .rifaaq-menu{
          display:block;
        }

        .rifaaq-links{
          display:none;
          flex-direction:column;
        }

        .rifaaq-links.show{
          display:flex;
        }

        .rifaaq-links a{
          text-align:center;
          background:rgba(255,255,255,.08);
        }
      }
    </style>

    <nav class="rifaaq-nav">
      <div class="rifaaq-inner">

        <div class="rifaaq-top">

          <a class="rifaaq-logo" href="index.html">
            رِفَاقُ زَادِ المُفَسِّرِينَ
          </a>

          <button
            class="rifaaq-menu"
            onclick="document.getElementById('rifaaqLinks').classList.toggle('show')">
            ☰
          </button>

        </div>

        <div class="rifaaq-links" id="rifaaqLinks">

          <a href="index.html">🏠 الرئيسية</a>
          <a href="dashboard.html">📊 المنصة</a>
          <a href="quran.html">📖 القرآن</a>
          <a href="tafsir.html">📚 التفسير</a>
          <a href="quiz.html">📝 الاختبارات</a>
          <a href="attendance.html">✅ الحضور</a>
          <a href="voice.html">🎙️ الصوت</a>
          <a href="announcements.html">📢 الإعلانات</a>
          <a href="feedback.html">💬 الملاحظات</a>
          <a href="profile.html">👤 الملف الشخصي</a>
          <a href="settings.html">⚙️ الإعدادات</a>
          <a href="admin.html">🛠️ الإدارة</a>

        </div>

      </div>
    </nav>
  `;

  document.body.prepend(nav);

});
