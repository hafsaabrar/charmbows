import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { title: 'Classic Hair Bow', subtitle: 'Handmade Bows', img: '/img/stainbow.jpg', link: '/silk-bow' },
  { title: 'Scrunchie', subtitle: 'Soft & Beautiful', img: '/img/silkscrunchies.jpg', link: '/silk-scrunchie' },
  { title: 'Potli Bag', subtitle: 'Traditional Elegance', img: '/img/elegentpotli.jpg', link: '/bag' },
  { title: 'Hairband', subtitle: 'Everyday Style', img: '/img/hairband.jpg', link: '/hairband' },
  { title: 'Hair Pins', subtitle: 'Little Details', img: '/img/pin5.jpg', link: '/pins' },
  { title: 'Korean Claw', subtitle: 'Chic Accessories', img: '/img/claw.jpg', link: '/koreanclaw' },
  { title: 'Jewelry', subtitle: 'Handmade Pieces', img: '/img/jewelry.jpg', link: '/jewelry' },
  { title: 'Hair Tassel', subtitle: 'Traditional Touch', img: '/img/tassel.jpg', link: '/hairtassel' },
  { title: 'Turkish Style Crown', subtitle: 'Special Occasions', img: '/img/crown.jpg', link: '/crown' },
  { title: 'Baby Footwear', subtitle: 'Tiny Treasures', img: '/img/babyafootwear.jpg', link: '/babyfootwear' },
  { title: 'Kids Fashion', subtitle: 'Made with Care', img: '/img/dress.jpg', link: '/kids-fashion' },
  { title: 'Night Accessories', subtitle: 'Beautiful Essentials', img: '/img/accessories.jpg', link: '/accessories' },
];

function Home() {

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('.fade-in-up').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) {
          el.classList.add('show');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="charm-home">

      {/* HERO ADVERTISEMENT */}

      <section className="charm-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 charm-hero-content">
              <span className="hero-label">
                Handcrafted in Pakistan
              </span>

              <h1>
                Charm Bows
                <span> Made for Mini Fashionistas</span>
              </h1>

              <p className="hero-description">
                Discover beautifully handcrafted hair accessories and
                exquisite jewelry designed to make you shine.
              </p>

              <div className="hero-buttons">
                <a href="#shop" className="hero-primary-btn">
                  Explore Collection
                  <span>↗</span>
                </a>

                <Link to="/our-story" className="hero-secondary-btn">
                  Our Story
                </Link>
              </div>

              <div className="hero-note">
                <span>✦</span>
                Made with love. Designed with care.
              </div>
            </div>

            {/* Product Image Collage */}

            <div className="col-lg-6 charm-hero-visual">
              <div className="hero-image-grid">

                <div className="hero-image hero-image-main">
                  <img
                    src="/img/stainbow.jpg"
                    alt="Handcrafted hair bows"
                  />
                  <span className="image-caption">
                    Beautifully Handmade
                  </span>
                </div>

                <div className="hero-image hero-image-top">
                  <img
                    src="/img/silkscrunchies.jpg"
                    alt="Silk scrunchies"
                  />
                </div>

                <div className="hero-image hero-image-bottom">
                  <img
                    src="/img/elegentpotli.jpg"
                    alt="Handmade potli bag"
                  />
                </div>

                <div className="hero-orange-decoration"></div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* BRAND FEATURES */}

      <section className="brand-features">
        <div className="container">
          <div className="row g-3">

            <div className="col-md-4">
              <div className="feature-item">
                <span>✦</span>
                <div>
                  <h6>Handcrafted with Care</h6>
                  <p>Thoughtful details in every piece</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-item">
                <span>♡</span>
                <div>
                  <h6>Made to Add Charm</h6>
                  <p>Little pieces, beautiful styles</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-item">
                <span>✧</span>
                <div>
                  <h6>Unique Collections</h6>
                  <p>Find something special for you</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* COLLECTIONS */}

      <section id="shop" className="showcase-section py-5">
        <div className="container py-4">

          <div className="collection-heading text-center fade-in-up">
            <span className="section-eyebrow">
              FIND YOUR FAVOURITE
            </span>

            <h2 className="section-title">
              Explore Our Collections
            </h2>

            <p>
              A little something special for every style.
            </p>

            <div className="title-underline"></div>
          </div>

          <div className="row g-4 mt-4">
            {categories.map((item, index) => (
              <div
                className={`col-lg-4 col-md-6 fade-in-up delay-${(index % 3) + 1}`}
                key={item.link}
              >
                <Link to={item.link} className="showcase-tile">

                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="showcase-overlay">

                    <span className="showcase-tag">
                      {item.subtitle}
                    </span>

                    <h4 className="showcase-title">
                      {item.title}
                    </h4>

                    <span className="showcase-cta">
                      Explore Designs <span>↗</span>
                    </span>

                  </div>

                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* BRAND MESSAGE */}

      <section className="brand-message py-5">
        <div className="container text-center py-5 fade-in-up">

          <span className="section-eyebrow">
            THE CHARM BOWS EXPERIENCE
          </span>

          <h2>
            Every little detail
            <span> makes it special.</span>
          </h2>

          <p>
            From delicate bows to beautiful accessories,
            discover handcrafted pieces that make
            everyday moments feel special.
          </p>

          <a href="#shop" className="hero-primary-btn">
            Discover Your Style ↗
          </a>

        </div>
      </section>


      {/* CUSTOMER REVIEWS */}

      <section id="testimonials" className="testimonials py-5">
        <div className="container py-5">

          <div className="collection-heading text-center fade-in-up">
            <span className="section-eyebrow">
              KIND WORDS
            </span>

            <h2 className="section-title">
              Happy Customers
            </h2>

            <div className="title-underline"></div>
          </div>

          <div className="row g-4 mt-4">

            <div className="col-lg-4 col-md-6 fade-in-up">
              <div className="testimonial-box p-4 text-center h-100">
                <div className="quote-icon">❝</div>

                <p className="review-text">
                  "The velvet bows are so beautifully crafted!
                  The quality is amazing."
                </p>

                <h6 className="customer-name">- Ayesha K.</h6>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 fade-in-up">
              <div className="testimonial-box p-4 text-center h-100">
                <div className="quote-icon">❝</div>

                <p className="review-text">
                  "My customized hair accessory is simply
                  perfect. Loved the little details!"
                </p>

                <h6 className="customer-name">- Fatima S.</h6>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 fade-in-up">
              <div className="testimonial-box p-4 text-center h-100">
                <div className="quote-icon">❝</div>

                <p className="review-text">
                  "Beautiful colors and lovely handmade
                  designs. Highly recommended!"
                </p>

                <h6 className="customer-name">- Zainab A.</h6>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;