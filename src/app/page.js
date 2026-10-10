import { Clock3, MapPin, Navigation } from "lucide-react";

export default function Home() {
  return (
    <>
      <nav className="navbar">

  <a href="#" className="logo">
    <img src="/navbarlogo.png" alt="Katch A Bite" />
  </a>

  <div className="nav-links">
    <a href="/KAB-menu.pdf" target="_blank" rel="noopener noreferrer">
  Menu
</a>
    <a href="#location">Location</a>
    <a href="tel:+918943936410">Order Now</a>
  </div>
</nav>

      <main>
        <section className="hero">
          <div className="overlay"></div>

          <div className="hero-content">
            <div className="hero-heading">
  <h1>
    Come on in.
    <br />
    You have arrived at
  </h1>

  <img
    src="/herologo.png"
    alt="Katch A Bite"
    className="hero-logo"
  />
</div>
            <p>Every neighbourhood deserves great rolls. Yours just got the best.</p>
            <a
  href="/KAB-menu.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="btn"
>
  View Menu
</a>
          </div>
        </section>

          <section id="menu" className="section cards-section">
  <h2>Our Besties</h2>

  <div className="cards">
    <div className="card">
      <div>
        <h3>Loaded Rolls</h3>
        <p>Juicy rolls loaded with meat/poultry/veggies, sauces, veggies, and flavour-packed fillings.</p>
      </div>
      <img src="/loaded-rolls.png" alt="Loaded Rolls" className="card-img" />
    </div>

    <div className="card">
      <div>
        <h3>Loaded Fries</h3>
        <p>Crispy fries loaded with melted cheese, savoury toppings, bold sauces, and irresistible flavour.</p>
      </div>
      <img src="/loaded-fries.png" alt="Loaded Fries" className="card-img" />
    </div>

    <div className="card">
      <div>
        <h3>Chicken Strips</h3>
        <p>Crispy on the outside, tender on the inside — chicken strips made for dipping and devouring.</p>
      </div>
      <img src="/chicken-strips.png" alt="Chicken Strips" className="card-img" />
    </div>

    <div className="card">
      <div>
        <h3>Stacked Burgers</h3>
        <p>Perfectly grilled burgers packed with juicy goodness, fresh toppings, and irresistible flavour.</p>
      </div>
      <img src="/stacked-burgers.png" alt="Stacked Burgers" className="card-img" />
    </div>

    <div className="card">
      <div>
        <h3>Signature Sauces</h3>
        <p>Handcrafted sauces that make every bite better — from creamy and smoky to spicy and bold.</p>
      </div>
      <img src="/signature-sauces.png" alt="Signature Sauces" className="card-img" />
    </div>

    <div className="card">
      <div>
        <h3>Chill Sips</h3>
        <p>Ice-cold refreshments served to be the perfect companion to every roll, fry, and bite.</p>
      </div>
      <img src="/chill-sips.png" alt="Chill Sips" className="card-img" />
    </div>
  </div>
</section>

  <section id="why-us" className="about-hero-section">
  <div className="about-hero-overlay"></div>

  <div className="about-hero-content">
    <h2>Fresh. Fast. Full of Flavour.</h2>

    <p>
      At Katch a Bite, we serve up rolls, loaded fries, and chicken strips that
      actually hit different — fresh ingredients, bold flavour & zero dry bites.
    </p>
    
    <p>
    Every roll is packed with care for that juicy, sauce-dripping bite you keep
      coming back for. Whether you need a quick fix or a full-on feast, we've got
      loaded fries, chilled drinks, and more, all under one roof.
      </p>

  </div>
</section>


        <section className="section benefits">
  <h2>Every Bite. Done Right</h2>

  <div className="benefits-grid">
    <div className="benefit-card">
      <div className="benefit-icon">🌿</div>
      <h3>Fresh Drip</h3>
      <p>
        We source the crispest veggies and quality meats daily. No stale energy, no cheap fillers - just pure & vibrant flavours that look as good as they taste.
      </p>
    </div>

    <div className="benefit-card">
      <div className="benefit-icon">🌶️</div>
      <h3>Flavour That Slaps</h3>
      <p>
        We don't do bland. Expect heavy spice blends and bold flavors packed into every single filling to keep your tastebuds buzzing.
      </p>
    </div>

    <div className="benefit-card">
      <div className="benefit-icon">👨‍🍳</div>
      <h3>Made with Care</h3>
      <p>
        We don't leave great food to chance. Every bite is made to deliver the same flavor, quality, and satisfaction every time.
      </p>
    </div>

    <div className="benefit-card">
      <div className="benefit-icon">⚡</div>
      <h3>Quickie Service</h3>
      <p>
        We know you’re busy. Our crew is locked in to get your food out at hyper-speed, whether you're chilling with us or grabbing a bag to go.
      </p>
    </div>
  </div>
</section>

        <section className="rolls-banner">
  <div className="rolls-banner-overlay"></div>

  <div className="rolls-banner-content">
    <h2>Rolls That Keep You Coming Back</h2>
    <p>One massive meal. Thick, juicy rolls packed with rich sauces, fresh crunch, and all the extra sides your group chat keeps talking about.</p>
  </div>
</section>

        <section id="location" className="section location-section">
  <div className="map-box">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.096673494807!2d76.2724396!3d9.9371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08730075054bfd%3A0xb8aaf0a2ef1dfd86!2sKatch%20a%20Bite!5e1!3m2!1sen!2skw!4v1787393079456!5m2!1sen!2skw"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="Katch A Bite Location"
  ></iframe>
</div>

  <div className="location-content">
    <span className="location-label">Time & Location</span>

    <h2>
      Craving? Drop by and
      <br />
      Katch a Bite!
    </h2>

    <p className="location-intro">
      Freshly grilled. Fully loaded. Open till late.
    </p>

    <div className="location-details">
      <div className="location-info">
        <div className="location-icon">
          <Clock3 size={25} />
        </div>

        <div>
          <h3>Opening Hours</h3>
          <p>4 PM to 12 AM — walk right in.</p>
        </div>
      </div>

      <div className="location-info">
        <div className="location-icon">
          <MapPin size={25} />
        </div>

        <div>
          <h3>Our Location</h3>
          <p>
            Shop No: 30/19/C11
            <br />
            Que West Commercial Center
            <br />
            Willingdon Island South
            <br />
            Matsyapuri
            <br />
            Kochi- 682029
          </p>
        </div>
      </div>
    </div>

    <a
      href="YOUR_GOOGLE_MAPS_DIRECTIONS_LINK"
      target="_blank"
      rel="noopener noreferrer"
      className="directions-btn"
    >
      <Navigation size={21} />
      Get Directions
    </a>
  </div>
</section>

        <section id="contact" className="section call-section">

  <h2>
    Hungry? Just give us a ring
  </h2>

  <p>
    Your order. Your place. On your schedule.
  </p>

  <a href="tel:+918943936410" className="btn">
    Order Now!
  </a>

</section>
      </main>

      <footer className="footer">

  <div className="footer-section">
    <h3>The HQ</h3>

    <p>Door No. 30/19/C11<br />
      Que West Commercial Center<br />
      Willingdon Island South<br />
      Matsyapuri, Kochi- 682029
    </p>
  </div>

  <div className="footer-section">
    <h3>🥙 Keep Rocking and Roll-ing</h3>

    <p>When your cravings call. We answer.</p>
  </div>

  <div className="footer-section">
    <h3>Follow Us</h3>

    <div className="footer-socials">
      <a
        href="https://instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Instagram
      </a>

      <a
        href="https://facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Facebook
      </a>
    </div>
  </div>

  <div className="footer-bottom">
    Trademark "Katch a Bite!" is owned by Katch a Bite! Private Ltd <br />
    Copyright © 2026 Katch a Bite!. All rights reserved.
  </div>

</footer>
    </>
  );
}