import React, { useEffect, useRef } from 'react';

function ProductGallery({ title, subtitle, products }) {
  const galleryRef = useRef(null);

  useEffect(() => {
    const root = galleryRef.current;
    if (!root) return;

    const cards = root.querySelectorAll('.fade-in-up');

    const revealVisible = () => {
      cards.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
          el.classList.add('show');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    cards.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, [products]);

  return (
    <main className="luxury-gallery" ref={galleryRef}>
      <div className="container py-5">

        <header className="gallery-heading text-center fade-in-up">
          <span className="gallery-eyebrow">
            THOUGHTFULLY HANDCRAFTED
          </span>

          <h1>{title}</h1>

          <p>{subtitle}</p>

          <div className="gallery-divider"></div>
        </header>

        <div className="row g-4">
          {products.map((item, index) => (
            <div
              className={`col-lg-4 col-md-6 fade-in-up delay-${(index % 3) + 1}`}
              key={item.img || item.title || index}
            >
              <article className="luxury-product-card">

                <a
                  href={item.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-image-wrap"
                  aria-label={`Order ${item.title} on WhatsApp`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                  />

                  {item.price && (
                    <span className="product-price">
                      {item.price}
                    </span>
                  )}
                </a>

                <div className="product-information">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a
                    href={item.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-order-btn"
                    aria-label={`Order ${item.title} via WhatsApp`}
                  >
                    Order via WhatsApp
                    <span aria-hidden="true"> ↗</span>
                  </a>

                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="gallery-bottom text-center fade-in-up">
          <span>HANDCRAFTED WITH CARE</span>

          <p>
            Every little detail makes it special.
          </p>
        </div>

      </div>
    </main>
  );
}

export default ProductGallery;