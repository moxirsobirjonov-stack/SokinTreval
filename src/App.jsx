import React, { useState } from "react"; // <-- useState qo‘shildi
import "./App.css";

function App() {
   

  const [hotel, setHotel] = useState(0)

  const hotels = [
    {
      name: " Address Jabal Omar",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3yH7xCB3nouIliiC6dIoHJBJucVC80H8ukw&s",
      video: "https://youtu.be/APVliocMe1k",
      abzor: "  Address Jabal Omar — Makka shahridagi 5 yulduzli zamonaviy mehmonxona bo‘lib, Masjidul Haromga taxminan 5–7 daqiqa piyoda masofada joylashgan. Mehmonxonada qulay va zamonaviy xonalar, bepul Wi-Fi, konditsioner, televizor, xona xizmati (room service) mavjud. Ichida bir nechta restoran va kafe bo‘lib, ularda arab, turk va xalqaro halol taomlar, nonushta, tushlik va kechki ovqat beriladi. Shuningdek mehmonxonada sport zali (fitness), savdo do‘konlari, lobby lounge, konferensiya zallari, bagaj saqlash xizmati va aeroport transfer kabi xizmatlar ham mavjud. Bu mehmonxona Umra va Haj ziyoratchilari uchun juda qulay va zamonaviy sharoitlarga ega."
    },
    {
      name: "Al Ebaa Hotel",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB9cRvIheggIK5bMc6pp__5fcx-v9cdVYoEw&s",
      video: "https://youtu.be/KSwnjC8p7GE",
      abzor: "Al Ebaa Hotel (Makka) — bu Umra va Hajj ziyoratchilari uchun mo‘ljallangan zamonaviy mehmonxona bo‘lib, Makka shahrida Masjidul Haromdan taxminan 1–1.1 km (taxminan 10–15 daqiqa piyoda) uzoqlikda joylashgan. Mehmonxonada ziyoratchilar uchun qulay sharoitlar yaratilgan: restoran va kafe mavjud, u yerda halal xalqaro va arab taomlari beriladi. Mehmonxonada bepul Wi-Fi, 24 soat ishlaydigan resepsion, liftlar, xona xizmati (room service), bagaj saqlash, xavfsizlik xizmati, valyuta ayirboshlash, nogironlar uchun mos xonalar mavjud. Xonalar konditsioner, televizor, choy-kofe tayyorlash jihozlari, o‘tirish joyi, kiyim shkafi, dush va bepul gigiyena vositalari bilan jihozlangan. Mehmonxona hududida avtoturargoh (parking), sovg‘a do‘koni, masjid yoki namoz joyi ham bor. Turli turdagi xonalar mavjud: 2 kishilik, 3 kishilik, 4 kishilik va oilaviy xonalar. Mehmonxona Makkaning muhim joylariga yaqin: Zamzam qudug‘i, Safa va Marva tepaliklari, Jabal Nur kabi ziyorat joylariga oson borish mumkin. Shu sababli Al Ebaa Hotel Umra qilayotgan ziyoratchilar uchun qulay, o‘rtacha narxli va Haramga yaqin mehmonxonalardan biri hisoblanadi."
    },
    {
      name: "Akhyor Al Mahbas",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi9k8MbaIW7OncrAHLuK6_nlnyriE9mNwkLQ&s",
      video: "https://youtu.be/INsfoIsQjN8",
      abzor: "Akhyor Al Mahbas Hotel — Saudiya Arabistonining Makka (Makkah) shahrida joylashgan mehmonxona bo‘lib, Umra va Haj ziyoratchilari uchun mo‘ljallangan. Mehmonxona Al-Aziziyah (Al Mahbas) hududida, Masjidul Haromdan taxminan 2–3 km uzoqlikda joylashgan. Odatda ziyoratchilar uchun avtobus (shuttle) yoki transport xizmatlari orqali Haramga borish imkoniyati bo‘ladi. Mehmonxona qulay va o‘rtacha narxdagi ziyoratchi mehmonxonalardan biri hisoblanadi."
    },
    {
      name: "Snood Al Anan",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0bkVpVeT35lSXLDT9voVxOgcHI3BtT2Gdbg&s",
      video: "https://youtu.be/EFXVbVORpFc",
      abzor: "Snood Al Anan Hotel — bu Saudiya Arabistonining Makka (Makkah) shahrida joylashgan mehmonxona bo‘lib, asosan Umra va Haj ziyoratchilariga xizmat ko‘rsatish uchun mo‘ljallangan. Mehmonxona oddiy, qulay va nisbatan arzon bo‘lgani sababli ko‘plab sayyohlik kompaniyalari Umra paketlarida ushbu mehmonxonadan foydalanadi. U Makka markaziga yaqin hududda joylashgan va ziyoratchilar uchun kerakli asosiy sharoitlarni taqdim etadi."
    },
    {
      name: "Emaar Elite",
      img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/573196335.jpg?k=e3de7f525ec4862a31c9fc08a6a0d66a0afb62930176682446b58996e11a1840&o=",
      video: "https://youtu.be/Ag3PLJa4p0g",
      abzor: "Emaar Elite Hotel — Saudiya Arabistonining Makka shahrida joylashgan 3 yulduzli mehmonxona bo‘lib, asosan Umra va Hajj ziyoratchilari uchun mo‘ljallangan. U Makka markazidagi tarixiy hududda joylashgan va Masjid al-Haromga nisbatan yaqin hisoblanadi."
    }
  ]

  const [modalOpen, setModalOpen] = useState(false);
  const [activeHotel, setActiveHotel] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    date: "",
  });

  const TELEGRAM_BOT_TOKEN = "8375555973:AAFbF_-JV9AHXmkFoBFAPZYa_rTfGRvVq5w";
  const TELEGRAM_CHAT_ID = 7533925077;



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.surname || !formData.phone || !formData.date) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    const message = `📌 Yangi joy band qilindi!\n\nIsm: ${formData.name} ${formData.surname}\nTel: ${formData.phone}\nSanasi: ${formData.date}`;

    try {
      await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}`
      );
      alert("Joy band qilindi!");
    } catch (error) {
      console.error("Xatolik:", error);
    }

    setModalOpen(false);
    setFormData({ name: "", surname: "", phone: "", date: "" });
  };




  
  return (
    <div className="hero">

    {/* MODAL */}
    {modalOpen && (
          <div className="modal">
            <div className="modalContent">
              <h2>Joy band qilish</h2>
              <input type="text" name="name" placeholder="Ism" value={formData.name} onChange={handleChange} />
              <input type="text" name="surname" placeholder="Familiya" value={formData.surname} onChange={handleChange} />
              <input type="tel" name="phone" placeholder="Telefon raqam" value={formData.phone} onChange={handleChange} />
              <input type="date" name="date" value={formData.date} onChange={handleChange} />
              <button className="submitBtn" onClick={handleSubmit}>Joy band qilish</button>
              <button className="closeBtn" onClick={() => setModalOpen(false)}>Bekor qilish</button>
            </div>
          </div>
        )}


      <header className="header">
        <div className="heder">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTviSt4o3ovIB6P-HJSM1zLNDVbsYAnDM1uKA&s"
            alt="Logotip"
          />
        </div>
        <p className="phone">📞 +998 90 123 45 67</p>
      </header>

      <div className="hero-container">
        <div className="hero-text">
          <p>Mazmunli ziyorat va sayohat</p>

          <h1>
            RASMIY <br />
            LITSENZIYAGA EGA BO‘LGAN <br />
            <span>UMRA SAFARI</span>
          </h1>

          <p>Umraga xotirjam boring!</p>

          <button className="btn" onClick={() => setModalOpen(true)}>
              Joy band qilish
            </button>
        </div>

        <div className="hero-img">
          <img src="https://jet-back.bank.uz/uploads/article_previews/7da20ebe90d40bbb74e301c7338a643d.webp" alt="Ka'ba tasviri" />
        </div>
      </div>

      <div className="gallery-section">
        <h1>
          <span className="green">9000</span> dan ortiq ziyoratchilar <br />
          biz bilan <span className="green">Umra amalini</span> <br />
          bajarishdi!
        </h1>

        <div className="gallery">
          {/* Galereya rasmlari */}
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvqPhW9XBKrCkOkMCeTJAp_9IqJKjDALYhVA&s" alt="Ziyoratchilar 1" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc3azB7RPLoykKN6JywW7Q53K4LSf0_BpoYA&s" alt="Ziyoratchilar 2" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb1PFD1YONu9UTLAYssgXqei-LCPmHunmE9A&s" alt="Ziyoratchilar 3" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqPwc8_kRzGfyfqniTtvg9X7qKqIs8W5oMMg&s" alt="Ziyoratchilar 4" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKbHRjxsS3H1C4TkiX2y8UfRGCWljLhCqndA&s" alt="Ziyoratchilar 5" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaM32Enn6Q4m-wrbYSHkBmsFuI6jzkBT6vlw&s" alt="Ziyoratchilar 6" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpGKLzZk_m6Yib1XPE-9CNf8IfIDXH-UHFbA&s" alt="Ziyoratchilar 7" />
          </div>
          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6j2XdqSyaHA4eXPFJ6_oHmQdObYb8laTu5g&s" alt="Ziyoratchilar 8" />
          </div>
        </div>
      </div>
      <section className="safety-section">
  <h2 className="safety-title">
    O'zingiz va yaqinlaringiz uchun <br />
    <span className="green-text">xavfsiz ziyorat</span> va sayohat
  </h2>

  <div className="safety-grid">
    {/* 1. Hujjatlar (Uzun blok) */}
    <div className="safety-card card-tall green-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Hujjatlar bilan ishlash</p>
      </div>
     
    </div>

    {/* 2. Aviabilet (Keng blok) */}
    <div className="safety-card blue-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Ishonchli aviabilet</p>
      </div>
     
    </div>

    {/* 3. Poezd (Kvadrat blok) */}
    <div className="safety-card dark-blue-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Madina - Makka tezyurar poezd xizmati</p>
      </div>

    </div>

    {/* 4. Qo'shimcha sayohatlar (Uzun blok) */}
    <div className="safety-card card-tall emerald-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Qo'shimcha sayohatlar</p>
      </div>
      
    </div>

    {/* 5. Mehmonxonalar (Kvadrat blok) */}
    <div className="safety-card sky-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Komfort mehmonxonalar</p>
      </div>
     
    </div>

    {/* 6. Shifokorlar (Kvadrat blok) */}
    <div className="safety-card light-blue-bg">
      <div className="card-header">
        <span className="check-mark">✓</span>
        <p>Malakali shifokorlar nazorati</p>
      </div>
      
    </div>
  </div>

  {/* Litsenziya qismi */}
  <div className="official-license">
    <div className="license-content">
      <h2>Rasmiy Litsenziya</h2>
      <p>
        "Safar time exclusive" MCHJ ga O'zbekiston Respublikasi Din ishlari 
        bo'yicha qo'mitasi tomonidan berilgan rasmiy Umra litsenziyasi.
      </p>
      <span className="license-footer">Berilgan sana: 21.11.2024</span>
    </div>
    <div className="license-image-box">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-bbV7LoXBb6Anuflo09c4c5n-GMzc7OQrfg&s" alt="License Document" />
    </div>
  </div>
</section>

<section className="guides-section">
  <h2 className="guides-title">
    Ma’naviy mazmunli safar, <br />
    <span className="green-text">malakali ellikboshilar</span>
  </h2>

  <div className="guides-grid">
    {/* 1. Zoirjon qori */}
    <div className="guide-card">
      <div className="guide-img-container">
        <img src="zoirjon-qori.jpg" alt="Zoirjon qori" />
      </div>
      <div className="guide-info">
        <h3>Zoirjon qori</h3>
        <p>5 yillik tajribaga ega ellikboshilardan biri. Ziyoratchilar har doim u kishining bilimlaridan mamnun holatda bo‘lishadi.</p>
      </div>
    </div>

    {/* 2. Anvar Ahmad */}
    <div className="guide-card">
      <div className="guide-img-container">
        <img src="anvar-ahmad.jpg" alt="Anvar Ahmad" />
      </div>
      <div className="guide-info">
        <h3>Anvar Ahmad</h3>
        <p>1999-yilda Misrdagi Al-Azhar universitetini tugatgan. 2002–2015-yillarda Shayx Muhammad Sodiq Muhammad Yusufdan saboq olib, bir necha ijozalar olgan.</p>
      </div>
    </div>

    {/* 3. Tursunov Zafarjon */}
    <div className="guide-card">
      <div className="guide-img-container">
        <img src="zafarjon.jpg" alt="Tursunov Zafarjon" />
      </div>
      <div className="guide-info">
        <h3>Tursunov Zafarjon</h3>
        <p>Ko‘kaldoshda o‘qituvchi (2000–2004), O‘zbekiston musulmonlari idorasida xalqaro aloqalar bo‘limi boshlig‘i bo‘lib ishlagan (2006–2011).</p>
      </div>
    </div>

    {/* 4. G'ofurov Jamoliddin */}
    <div className="guide-card">
      <div className="guide-img-container">
        <img src="jamoliddin.jpg" alt="G‘ofurov Jamoliddin" />
      </div>
      <div className="guide-info">
        <h3>G‘ofurov Jamoliddin</h3>
        <p>1999–2001-yillarda "Misr fan va ta’lim" markazida arab tili yo‘nalishini tugatib, keyin bir yil Ma’hadda arab tilidan dars bergan.</p>
      </div>
    </div>
  </div>

  <div className="booking-footer">
    <p>Ilmli insonlar bilan ziyorat va sayohat qiling!</p>
    <button className="btn" onClick={() => setModalOpen(true)}>
      <span className="fingerprint-icon"></span> JOY BAND QILISH
    </button>
  </div>
</section>

     
      {/* HOTELS SECTION */}
      <section className="mehmonxona">
        <h1 className="section-title">Bizning <span className="green-text">Mehmonxonalar</span></h1>
        <div className="hotelButtons">
          {hotels.map((h, index) => (
            <button
              key={index}
              className={hotel === index ? "active-btn" : ""}
              onClick={() => setHotel(index)}
            >
              {h.name}
            </button>
          ))}
        </div>
        <div className="hotelCard">
          <img src={hotels[hotel].img} alt={hotels[hotel].name} />
          <div className="hotel-info">
            <h2>{hotels[hotel].name}</h2>
            <p>{hotels[hotel].abzor}</p>
            <button className="videoBtn" onClick={() => window.open(hotels[hotel].video, "_blank")}>
              🎥 Mehmonxona videosini ko'rish
            </button>
          </div>
        </div>
      </section> 
      {/* 2-BO'LIM: TAQQOSLASH (RED vs GREEN) */}
      <section className="compare-section">
        <h2 className="title">Siz qanday sayohat qilishni xohlaysiz? <span className="green">Tanlang</span></h2>
        <div className="compare-grid">
          <div className="compare-card red-side">
            <h3>Ishonchsiz, litsenziyasi yo‘q tur firma bilan:</h3>
            <ul>
              <li><span>❌</span> Litsenziyasiz firma jarimaga tortilishi mumkin</li>
              <li><span>❌</span> Arzon aviakompaniya reyslari kechikishi</li>
              <li><span>❌</span> Arzon transport sizni ziyorat paytida charchatadi</li>
              <li><span>❌</span> Mehmonxonalar Haramdan uzoqligi vaqtingizni oladi</li>
              <li><span>❌</span> Firibgarlar qo‘liga tushib qolishingiz mumkin</li>
            </ul>
            <img src="https://www.safartravel.uz/images/tild3239-6132-4938-a237-656465663366__upset_man.png" alt="" />
          </div>
          <div className="compare-card green-side">
            <h3>Biz bilan ishonchli va xavfsiz ziyorat:</h3>
            <ul>
              <li><span>✅</span> Litsenziyamiz borligi tufayli qonuniy himoyalangansiz</li>
              <li><span>✅</span> Umra vizasi oddiy viza imkoniyatidan ko‘proq</li>
              <li><span>✅</span> Ishonchli aviakompaniya bilan o‘z vaqtida uchasiz</li>
              <li><span>✅</span> Mehmonxonalar yaqinligi sabab ko‘proq ibodat qilasiz</li>
              <li><span>✅</span> Biz sizga rasmiy shartnoma beramiz. Hammasi qonuniy</li>
            </ul>
            <img src="https://www.safartravel.uz/images/tild6332-6236-4236-a139-386230386135__happy_man.png" alt="" />
          </div>
        </div>
      </section>
{/* 2-QISM: BONUSLAR VA XIZMATLAR */}
<section className="services-list-section">
        <div className="bonus-header">
          <h2>Ziyoratchilarimiz uchun</h2>
          <h1 className="green-txt">bonuslar</h1>
        </div>

        <div className="bonus-row">
          <div className="bonus-box green-bg">
            <span>Nimcha va sumka</span>
            <img src="" alt="Bag" />
          </div>
          <div className="bonus-box blue-bg">
            <span>5 L zam-zam suvi</span>
            <img src="https://www.safartravel.uz/images/tild3766-3861-4434-a335-356135343932__water.png" alt="Water" />
          </div>
          <div className="bonus-box green-bg">
            <span>Umra qo'llanma kitobchasi</span>
            <img src="https://www.safartravel.uz/images/tild3532-3736-4731-b561-306331656638__image_2696.png" alt="Book" />
          </div>
        </div>

        <div className="services-title-area">
          <h2>Sizga <span className="green-txt">taklif qiladigan</span></h2>
          <h1 className="green-txt">xizmatlarimiz</h1>
        </div>

        <div className="list-grid">
          {[
            "Aviachipta", "Rasmiy viza", "Mehmonxona",
            "Transport", "Taomlanish", "Ellikboshi",
            "Ishchi guruh", "Shifokor", "Makka & Madinada ekskursiyalar",
            "Tezyurar poezd"
          ].map((text, i) => (
            <div key={i} className="list-item">
              <div className="num-box">{i + 1}</div>
              <p>{text}</p>
            </div>
          ))}
          <div className="list-item special-bonus">
            <div className="num-box gift">🎁</div>
            <p>Bonuslar</p>
          </div>
        </div>
      </section>
      <section className="pricing-container">
      <h2 className="pricing-title">
        Siz uchun <span className="green-hl">3 xil tariflarimiz</span> mavjud:
      </h2>

      <div className="pricing-wrapper">
        {/* STANDART TARIF */}
        <div className="plan-card plan-standart">
          <div className="plan-header">STANDART</div>
          <ul className="plan-features">
            <li>✅ Rasmiy Umra vizasi</li>
            <li>✅ Toshkent → Jidda to'g'ridan-to'g'ri reys</li>
            <li>✅ 3 yulduzli mehmonxonalar (★★★)</li>
            <li>✅ Aeroportda kutib olish va transfer</li>
            <li>✅ Madinadan → Makkaga avtobus</li>
            <li>✅ 3 mahal o'zbek milliy taomlari</li>
            <li>✅ Malakali ellikboshilar</li>
            <li>✅ Tajribali ishchi guruh</li>
            <li>✅ Shifokorlar</li>
          </ul>
          <div className="price-box">
            <span className="amount">$1300</span> <span className="from">dan boshlab</span>
          </div>
        </div>

        {/* KOMFORT TARIF */}
        <div className="plan-card plan-komfort">

          <div className="plan-header">KOMFORT</div>
          <ul className="plan-features">
            <li>✅ Rasmiy Umra vizasi</li>
            <li>✅ Toshkent → Jidda to'g'ri reys</li>
            <li>✅ 4 yulduzli mehmonxonalar (★★★★)</li>
            <li>✅ Madinadan → Makkaga tezyurar poezd</li>
            <li>✅ Haram hududigacha piyoda (600m)</li>
            <li>✅ Ovqatlanish 2 mahal Shved stoli</li>
            <li>✅ Malakali ellikboshilar</li>
            <li>✅ Shifokorlar</li>
          </ul>
          <div className="img-preview">
            <img src="https://www.safartravel.uz/images/tild3831-6232-4262-a331-616461303238__poyezd.png" alt="Train" />
          </div>
          <div className="price-box">
            <span className="amount">$1450</span> <span className="from">dan boshlab</span>
          </div>
        </div>

        {/* LUX TARIF */}
        <div className="plan-card plan-lux">
         
          <div className="plan-header">LUX</div>
          <ul className="plan-features">
            <li>✅ Rasmiy Umra vizasi</li>
            <li>✅ Toshkent → Jidda to'g'ri reys</li>
            <li>✅ Makkada 5 yulduzli ADRESS mehmonxonasi</li>
            <li>✅ Madinadan → Makkaga tezyurar poezd</li>
            <li>✅ Haram hududigacha piyoda (300m)</li>
            <li>✅ Ovqatlanish 2 mahal Shved stoli</li>
            <li>✅ Malakali ellikboshilar</li>
          </ul>
          <div className="img-preview">
            <div className="aba">
            <img src="https://www.safartravel.uz/images/tild3139-6363-4636-b236-646235653136__adress.png" alt="Lux Hotel" />
            </div>
          </div>
          <div className="price-box">
            <span className="amount">$1650</span> <span className="from">dan boshlab</span>
          </div>
        </div>
      </div>

      <div className="pricing-bottom">
        <button className="btn"onClick={() => setModalOpen(true)}>
            JOY BAND QILISH
        </button>
      </div>
    </section>
    <section className="location-section">
  <div className="address-flex">

    <div className="address-dark-card">
      <h2 className="title-38 green">Sokin Travel ofisi manzili:</h2>

      <p className="text-large">
        Chilonzor 9-daxa, Rayhon chorraxasida joylashgan, Toshkent, Toshkent, O‘zbekiston
      </p>

    </div>

    <div className="office-photo-box">
      <img
        src="https://frankfurt.apollo.olxcdn.com/v1/files/8k8kl1mbvv1p2-UZ/image"
        alt="Sokin Travel ofisi"
      />
    </div>

  </div>

  <div className="map-box">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2998.024903249288!2d69.2020572759131!3d41.28656247131278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8bb117b0bc0f%3A0xa097ae5e84d1f63a!2sSokin%20travel!5e0!3m2!1sru!2s!4v1773463016444!5m2!1sru!2s"
      width="100%"
      height="400"
      style={{ border: 0, borderRadius: "20px" }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>

  <footer className="footer-black">

    <div className="footer-left">
      <h2 className="footer-logo">Sokin TRAVEL</h2>

      <p>
        Rasmiy litsenziyaga ega Umra ziyorati <br />
        "SOKIN TRAVEL" turistik kompaniyasi
      </p>
    </div>

    <div className="footer-right">
      <h2 className="footer-phone">📞 +998 90 123 45 67</h2>

      <div className="social-row">
        <div className="s-icon">TG</div>
        <div className="s-icon">INST</div>
        <div className="s-icon">YT</div>
      </div>
    </div>

  </footer>
</section>

    </div>
  );
}

export default App;