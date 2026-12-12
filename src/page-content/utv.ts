// utv.ts — extracted page body content (P2C). English source of truth
// for this page's body; rendered via set:html. Spanish variant added P3A
// (formal "usted"). "Dinosaur Country" is the site's own descriptive
// nickname (not an official place name per the multilingual handoff's
// proper-noun list), so it's translated as "Tierra de los Dinosaurios"
// consistently across every Spanish page. YouTube iframe `title`
// attributes ("Doc's Beach Vernal Utah") are proper nouns only — kept
// verbatim in both locales.
import { SITE } from '../config/site';
import { DEFAULT_LOCALE } from '../lib/i18n';

/** Marker where src/pages/utv/index.astro inserts the ReviewsCarousel
 *  (English page only, right after the pricing section). */
export const REVIEWS_SLOT = '<!-- REVIEWS-SLOT -->';

// The Doc's Beach carousel, hoisted out of the eight locale blocks (B-5a).
// Byte-identical in all eight before this change. See home.ts for the pair;
// this one has no keyboard or swipe handling, only the transform sign —
// made direction-aware in the B-5b fix milestone (effective direction from
// computed style, same as home.ts; its buttons need no work, B-5b measured
// the flex anchors mirroring for free).
const DOCS_BEACH_CAROUSEL_JS = `    // Doc's Beach Carousel
    (function() {
      var track = document.querySelector('.docs-beach-carousel-track');
      var slides = document.querySelectorAll('.docs-beach-carousel-slide');
      var dots = document.querySelectorAll('.docs-beach-dot');
      var prevBtn = document.querySelector('.docs-beach-carousel-btn.prev');
      var nextBtn = document.querySelector('.docs-beach-carousel-btn.next');
      var current = 0;
      var total = slides.length;
      var rtl = getComputedStyle(track).direction === 'rtl';

      function goTo(index) {
        current = (index + total) % total;
        track.style.transform = 'translateX(' + (current * (rtl ? 100 : -100)) + '%)';
        dots.forEach(function(d, i) {
          d.classList.toggle('active', i === current);
        });
      }

      prevBtn.addEventListener('click', function() { goTo(current - 1); });
      nextBtn.addEventListener('click', function() { goTo(current + 1); });
      dots.forEach(function(dot) {
        dot.addEventListener('click', function() { goTo(parseInt(this.dataset.index)); });
      });
    })();`;

export const bodyHtml = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>&#8250;</span>
        <span class="current">Trails</span>
      </nav>
      <div class="status-badge" style="animation:none;">Guided Tours</div>
      <h1 class="trail-hero-title">Guided UTV Tours in Vernal, Utah</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} Google reviews</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#9201;</span><span>3-hour guided tour</span></div>
        <div class="trail-hero-meta-item"><span>&#128181;</span><span>$${SITE.pricing.baseTour} per machine &middot; seats 2</span></div>
      </div>
      <div class="utv-hero-ctas">
        <a href="${SITE.booking.path}" class="cta-button primary">Check Availability &amp; Book</a>
        <a href="${SITE.phoneHrefDash}" class="cta-button secondary">&#128222; Call ${SITE.phoneDisplay}</a>
      </div>
    </div>
  </div>

  <!-- MAIN -->
  <div class="trail-main">

    <!-- ANSWER-FIRST INTRO + PRICING (SEO Phase 2 / Item 2, 2026-12-10).
         Every fact below comes from SITE (src/config/site.ts) or from the
         live FAQ, safety and cancellation pages. Nothing new is asserted. -->
    <section class="utv-answer" aria-labelledby="utv-answer-heading">
      <h2 id="utv-answer-heading">One Guided Tour, Five Trail Systems, Priced per Machine</h2>
      <div class="section-divider"></div>
      <p><strong>Adventure Tours Vernal runs a guided 3-hour UTV tour from Vernal, Utah, and you choose which of five trail systems it explores:</strong> Doc's Beach, Moonshine Arch, Ashley Gorge, the Outlaw Trail or Asphalt Ridge. You drive a ${SITE.fleet.vehicle} side-by-side, guided by locals Dave and Trudy Wilson. The tour costs <strong>$${SITE.pricing.baseTour} per machine</strong>, and each machine seats ${SITE.fleet.seatsPerMachine} riders.</p>
      <p>You don't need any off-road experience: every tour starts with a safety orientation and hands-on training on the vehicle. Drivers must be 18 or older with a valid driver's license, and passengers can be as young as 2. We're open daily, 7am to 7pm Mountain Time. Book online to see live availability, or call <a href="${SITE.phoneHrefDash}">${SITE.phoneDisplay}</a> and we'll help you pick a trail.</p>

      <div class="utv-pricing" id="pricing">
        <h3>Tour Pricing</h3>
        <table class="utv-price-table">
          <thead>
            <tr><th scope="col">Option</th><th scope="col">Price</th><th scope="col">What it covers</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Guided 3-hour tour</th><td><strong>$${SITE.pricing.baseTour}</strong> per machine</td><td>One ${SITE.fleet.vehicle} with up to ${SITE.fleet.seatsPerMachine} riders, your guide, and everything listed under "What's included"</td></tr>
            <tr><th scope="row">Ride-along passenger</th><td><strong>$${SITE.pricing.rideAlong}</strong> per rider</td><td>Adds a third rider, who rides as a passenger with your guide</td></tr>
            <tr><th scope="row">Extra time</th><td><strong>$${SITE.pricing.overagePerHour}</strong> per hour, per machine</td><td>Extends your tour beyond 3 hours</td></tr>
          </tbody>
        </table>
        <p class="utv-note">A ${SITE.minGroup}-person minimum applies, and groups of up to ${SITE.maxGroup} guests (${SITE.fleet.count} machines) are welcome. For example, two couples on two machines pay $${SITE.pricing.baseTour * 2} for the standard 3-hour tour. A vehicle damage waiver is required on every tour; the <a href="/cancellation-policy/">cancellation policy</a> explains its terms. Bringing your own machine or planning a custom ride? <a href="${SITE.phoneHrefDash}">Call us</a> first so we can plan the right route.</p>
        <div class="utv-inline-ctas">
          <a href="${SITE.booking.path}" class="tour-book-btn utv-btn">See Available Times</a>
          <a href="${SITE.phoneHrefDash}" class="call-sidebar-btn utv-btn">&#128222; ${SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>

    ${REVIEWS_SLOT}

      <!-- DOC'S BEACH CAROUSEL -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Real rides from Vernal's backcountry — no filter needed.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Previous video">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Next video">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + SIDEBAR -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Five Legendary Trails in Utah's Dinosaur Country</h2>
        <div class="section-divider"></div>
        <p>Your guided tour can explore any one of five trail systems, all reaching into some of the most spectacular backcountry in the Uintah Basin. Whether you're chasing sweeping canyon views, ancient petroglyphs, or wildlife encounters, there's a trail for every adventurer. You pick it when you book.</p>
        <p>All tours are guided by Dave and Trudy Wilson aboard Kawasaki KRX 1000 side-by-sides — built for comfort, power, and safety. From the riverside sands of Doc's Beach to the ridge-top panoramas of Asphalt Ridge, every ride is an experience you won't forget.</p>
        <p>Keep your eyes open for golden eagles, bald eagles, owls, osprey, falcon, deer, and even cougar along the way — Vernal's backcountry is alive with wildlife at every turn.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Trail Highlights</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Golden &amp; Bald Eagles</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Owls, Osprey &amp; Falcon</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Deer &amp; Cougar</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Ancient Petroglyphs</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Scenic Overlooks</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Green River Views</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Family Friendly</span></li>
        </ul>
        <a href="/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Book a Trail</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- WHAT'S INCLUDED + HOW IT WORKS -->
    <div class="utv-two-col">
      <section class="utv-card" id="whats-included" aria-labelledby="utv-included-heading">
        <h2 id="utv-included-heading">What's Included</h2>
        <ul class="utv-checklist">
          <li>A ${SITE.fleet.vehicle} side-by-side with ${SITE.fleet.suspension}</li>
          <li>Local guides who know these trails and can offer easier alternatives on the rougher sections</li>
          <li>A safety orientation and hands-on vehicle training before you leave</li>
          <li>A walkie-talkie in every vehicle to stay in touch with your guide</li>
          <li>Helmets on request</li>
          <li>Complimentary water and a small snack</li>
          <li>A first aid kit on every tour, with a guide trained in wilderness first aid</li>
        </ul>
        <p class="utv-note">We suggest sunglasses, a hat, sunscreen, layers and closed-toe shoes. See <a href="/guides/what-to-bring/">what to bring on a UTV tour</a> and <a href="/guides/what-to-wear-utv-tour/">what to wear</a>.</p>
      </section>

      <section class="utv-card" id="how-it-works" aria-labelledby="utv-how-heading">
        <h2 id="utv-how-heading">How Your Tour Works</h2>
        <ol class="utv-steps">
          <li><strong>Book.</strong> Pick your date, time and trail system on the <a href="${SITE.booking.path}">live booking calendar</a>, or call ${SITE.phoneDisplay}.</li>
          <li><strong>Read your confirmation email.</strong> It has the important details for your tour.</li>
          <li><strong>Arrive 30 minutes early.</strong> We cover waivers, gear and the safety orientation before departure. Your reservation time is the departure time, and late arrivals can lose their spot.</li>
          <li><strong>Ride.</strong> About 3 hours on the trail system you chose, with your guide leading and a walkie-talkie in your vehicle. Want longer? Ask about adding time at $${SITE.pricing.overagePerHour} per hour, per machine.</li>
        </ol>
      </section>
    </div>

    <!-- PROMO VIDEO — 3D FRAME -->
    <div class="promo-video-section">
      <h2>5 Trails. 5 Adventures. 1 Extraordinary Place.</h2>
      <p>Get a taste of everything Vernal's backcountry has to offer.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- PHOTO GALLERY -->
    <div class="photo-gallery-section">
      <h2>A glimpse of the terrain, scenery, and adventure waiting for you on the trails.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Doc's Beach guided UTV tour — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Doc's Beach off-road UTV trail Vernal Utah">
        </div>
        
      </div>
    </div>

    <!-- CTA -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">ADVENTURE AWAITS</span>
      <h3>Ready to Hit the Trails?</h3>
      <p>Five legendary destinations. Book your guided tour today and let Dave and Trudy Wilson show you what Vernal's backcountry is all about.</p>
      <div class="cta-buttons">
        <a href="/booking/" class="cta-button primary">Book Your Adventure</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- TRAIL SYSTEMS ORIENTATION MAP -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Every Adventure Tours Vernal ride begins at a single staging point in town and heads out to one of five distinct trail systems, each with its own terrain and character. The diagram below shows how the five relate before you explore them one by one.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Schematic diagram of Adventure Tours Vernal's five UTV trail systems — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge, and Outlaw Trail — arranged as labeled spokes around a central Vernal, Utah tour staging point. It shows the trail systems and their shared starting point only, and is not drawn to scale and shows no routes, distances, directions, or trailhead locations." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Five distinct trail systems, one Vernal staging point. Schematic diagram — not to scale, and it shows no routes, distances, or trailhead locations.</figcaption>
    </figure>

    <!-- ALL TRAILS -->
<div class="other-trails-section">
  <h2>Choose Your Trail System</h2>
  <p class="utv-trails-intro">Every tour is the same 3-hour guided ride at the same price. Pick the trail system that fits your group when you book, or <a href="/utv/best-utv-trails-vernal/">compare the trails in detail</a>.</p>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>All Skill Levels</span><p>Sandy desert washes and open terrain down to the Green River corridor.</p></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Scenic &amp; Historic</span><p>Red rock canyons to a natural sandstone arch deep in the backcountry.</p></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Canyon Adventure</span><p>Towering sandstone walls framing a winding river valley.</p></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Historic Route</span><p>The canyon-country route once used by Butch Cassidy and the Wild Bunch.</p></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Panoramic Views</span><p>A ridge-top climb with 360-degree views of Dinosaur Country.</p></div>
    </div>

  </div>
</div>


    <!-- WHO CAN RIDE + CANCELLATION -->
    <div class="utv-two-col">
      <section class="utv-card" id="who-can-ride" aria-labelledby="utv-who-heading">
        <h2 id="utv-who-heading">Who Can Ride</h2>
        <ul class="utv-checklist">
          <li><strong>Drivers:</strong> 18 or older, with a valid driver's license</li>
          <li><strong>Passengers:</strong> 2 or older; a parent or guardian signs the waiver for minors</li>
          <li><strong>Experience:</strong> none needed, because full safety training comes first</li>
          <li><strong>Health:</strong> tell us in advance about any back, neck or heart condition. Pregnant guests should check with their doctor first.</li>
          <li><strong>Alcohol and drugs:</strong> zero tolerance, and anyone under the influence won't ride</li>
        </ul>
        <p class="utv-note">First time off-road? Read our <a href="/utv/beginners-guide-to-utv-tours-vernal/">beginner's guide to UTV tours</a>. Bringing kids? See the <a href="/utv/family-utv-guide-vernal/">family UTV guide</a>. Planning for a crowd? Start with <a href="/utv/group-utv-tours-vernal/">group UTV tours</a>, or see <a href="/utv/private-utv-tours-vernal/">private tours</a> for just your party. Full rules: <a href="/safety-guidelines/">safety guidelines</a>.</p>
      </section>

      <section class="utv-card" id="cancellation" aria-labelledby="utv-cancel-heading">
        <h2 id="utv-cancel-heading">Cancellation &amp; Weather</h2>
        <ul class="utv-checklist">
          <li><strong>72 hours or more</strong> before departure: full refund</li>
          <li><strong>48 to 72 hours</strong> before departure: 50% refund</li>
          <li><strong>Less than 48 hours</strong> before departure: no refund</li>
          <li><strong>Groups of 5 or more vehicles:</strong> full refund with 2 weeks' notice, no refund after that</li>
        </ul>
        <p class="utv-note">We ride rain or shine. If we cancel for extreme weather, you can reschedule or take a full refund. If you choose not to ride because of rain, the standard policy applies. Read the full <a href="/cancellation-policy/">cancellation policy</a> or the <a href="/faq/">tour FAQ</a>.</p>
      </section>
    </div>

  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/booking/'">Book Your Adventure Now</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

const ES = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/es/">Inicio</a>
        <span>&#8250;</span>
        <span class="current">Senderos</span>
      </nav>
      <div class="status-badge" style="animation:none;">Guía de Senderos</div>
      <h1 class="trail-hero-title">Nuestros Senderos</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} reseñas de Google</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>Todas las Edades son Bienvenidas</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>Fauna Silvestre y Petroglifos</span></div>
      </div>
    </div>
  </div>

  <!-- PRINCIPAL -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- CARRUSEL DE DOC'S BEACH -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Recorridos reales por la zona agreste de Vernal — sin filtros.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Video anterior">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Video siguiente">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + SIDEBAR -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Cinco Senderos Legendarios en la Tierra de los Dinosaurios de Utah</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernal ofrece cinco tours guiados en UTV a través de algunos de los paisajes más espectaculares de la zona agreste de la Cuenca de Uintah. Ya sea que busque vistas impresionantes de cañones, petroglifos antiguos o encuentros con la fauna silvestre, hay un sendero para cada aventurero.</p>
        <p>Todos los tours son guiados por Dave y Trudy Wilson a bordo de UTV Kawasaki KRX 1000 — construidos para comodidad, potencia y seguridad. Desde las arenas ribereñas de Doc's Beach hasta las panorámicas desde la cresta de Asphalt Ridge, cada recorrido es una experiencia que no olvidará.</p>
        <p>Esté atento a águilas doradas, águilas calvas, búhos, águilas pescadoras, halcones, venados e incluso pumas en el camino — la zona agreste de Vernal está llena de vida silvestre en cada curva.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Aspectos Destacados del Sendero</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Águilas Doradas y Calvas</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Búhos, Águilas Pescadoras y Halcones</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Venados y Pumas</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Petroglifos Antiguos</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Miradores Escénicos</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Vistas del Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Apto para Familias</span></li>
        </ul>
        <a href="/es/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Reserve un Sendero</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- VIDEO PROMOCIONAL — MARCO 3D -->
    <div class="promo-video-section">
      <h2>5 Senderos. 5 Aventuras. 1 Lugar Extraordinario.</h2>
      <p>Disfrute un adelanto de todo lo que ofrece la zona agreste de Vernal.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- GALERÍA DE FOTOS -->
    <div class="photo-gallery-section">
      <h2>Un vistazo al terreno, el paisaje y la aventura que le esperan en los senderos.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Tour guiado en UTV por Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Sendero todo terreno en UTV por Doc's Beach, Vernal Utah">
        </div>

      </div>
    </div>

    <!-- LLAMADA A LA ACCIÓN -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">LA AVENTURA LO ESPERA</span>
      <h3>¿Listo para Recorrer los Senderos?</h3>
      <p>Cinco destinos legendarios. Reserve su tour guiado hoy y deje que Dave y Trudy Wilson le muestren de qué se trata la zona agreste de Vernal.</p>
      <div class="cta-buttons">
        <a href="/es/booking/" class="cta-button primary">Reserve Su Aventura</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- MAPA DE ORIENTACIÓN DE LOS SISTEMAS DE SENDEROS -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Cada recorrido de Adventure Tours Vernal comienza en un único punto de encuentro en la ciudad y se dirige hacia uno de cinco sistemas de senderos distintos, cada uno con su propio terreno y carácter. El siguiente diagrama muestra cómo se relacionan los cinco antes de que los explore uno por uno.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Diagrama esquemático de los cinco sistemas de senderos en UTV de Adventure Tours Vernal — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge y Outlaw Trail — organizados como radios etiquetados alrededor de un punto central de encuentro de tours en Vernal, Utah. Muestra únicamente los sistemas de senderos y su punto de partida compartido, no está dibujado a escala y no muestra rutas, distancias, direcciones ni ubicaciones de cabeceras de sendero." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Cinco sistemas de senderos distintos, un solo punto de encuentro en Vernal. Diagrama esquemático — no a escala, y no muestra rutas, distancias ni ubicaciones de cabeceras de sendero.</figcaption>
    </figure>

    <!-- TODOS LOS SENDEROS -->
<div class="other-trails-section">
  <h2>Explore Todos los Senderos</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>Todos los Niveles</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Escénico e Histórico</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Aventura en Cañón</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Ruta Histórica</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Vistas Panorámicas</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/es/booking/'">Reserve Su Aventura Ahora</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

// Italian variant added P6 (formal "Lei" register, mirrors ES structure
// 1:1). "Dinosaur Country" -> "Terra dei Dinosauri" per the locked
// glossary's fixed-phrase entry. YouTube iframe `title` attributes
// ("Doc's Beach Vernal Utah") are proper nouns only — kept verbatim.
const IT = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/it/">Home</a>
        <span>&#8250;</span>
        <span class="current">Sentieri</span>
      </nav>
      <div class="status-badge" style="animation:none;">Guida ai Sentieri</div>
      <h1 class="trail-hero-title">I Nostri Sentieri</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} recensioni Google</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>Adatto a Tutte le Età</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>Fauna Selvatica e Petroglifi</span></div>
      </div>
    </div>
  </div>

  <!-- PRINCIPALE -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- CAROSELLO DI DOC'S BEACH -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Riprese autentiche dal backcountry di Vernal — senza filtri.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Video precedente">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Video successivo">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + BARRA LATERALE -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Cinque Sentieri Leggendari nella Terra dei Dinosauri dello Utah</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernal offre cinque tour guidati in UTV attraverso alcuni dei paesaggi più spettacolari del backcountry dello Uintah Basin. Che si cerchino viste mozzafiato sui canyon, antichi petroglifi o incontri con la fauna selvatica, c'è un sentiero adatto a ogni avventuriero.</p>
        <p>Tutti i tour sono guidati da Dave e Trudy Wilson a bordo di UTV Kawasaki KRX 1000 side-by-side — costruiti per comfort, potenza e sicurezza. Dalle sabbie fluviali di Doc's Beach ai panorami di cresta di Asphalt Ridge, ogni tour è un'esperienza che non dimenticherà.</p>
        <p>Tenga d'occhio aquile reali, aquile calve, gufi, falchi pescatori, falchi, cervi e persino puma lungo il percorso — il backcountry di Vernal è pieno di fauna selvatica a ogni curva.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Punti Salienti del Sentiero</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Aquile Reali e Calve</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Gufi, Falchi Pescatori e Falchi</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Cervi e Puma</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Antichi Petroglifi</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Punti Panoramici</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Vista sul Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Adatto alle Famiglie</span></li>
        </ul>
        <a href="/it/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Prenoti un Sentiero</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- VIDEO PROMOZIONALE — CORNICE 3D -->
    <div class="promo-video-section">
      <h2>5 Sentieri. 5 Avventure. 1 Luogo Straordinario.</h2>
      <p>Scopra un assaggio di tutto ciò che il backcountry di Vernal ha da offrire.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- GALLERIA FOTOGRAFICA -->
    <div class="photo-gallery-section">
      <h2>Uno sguardo al terreno, al paesaggio e all'avventura che La attendono sui sentieri.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Tour guidato in UTV a Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Sentiero UTV fuoristrada a Doc's Beach, Vernal Utah">
        </div>

      </div>
    </div>

    <!-- CHIAMATA ALL'AZIONE -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">L'AVVENTURA LA ASPETTA</span>
      <h3>Pronto a Percorrere i Sentieri?</h3>
      <p>Cinque destinazioni leggendarie. Prenoti il Suo tour guidato oggi stesso e lasci che Dave e Trudy Wilson Le mostrino di cosa si tratta il backcountry di Vernal.</p>
      <div class="cta-buttons">
        <a href="/it/booking/" class="cta-button primary">Prenoti la Sua Avventura</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- MAPPA DI ORIENTAMENTO DEI SISTEMI DI SENTIERI -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Ogni tour di Adventure Tours Vernal parte da un unico punto di ritrovo in città e si dirige verso uno dei cinque sistemi di sentieri distinti, ciascuno con il proprio terreno e carattere. Lo schema qui sotto mostra come si relazionano i cinque sistemi prima di esplorarli uno per uno.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Diagramma schematico dei cinque sistemi di sentieri UTV di Adventure Tours Vernal — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge e Outlaw Trail — disposti come raggi etichettati attorno a un punto centrale di ritrovo dei tour a Vernal, Utah. Mostra solo i sistemi di sentieri e il loro punto di partenza comune, non è disegnato in scala e non mostra percorsi, distanze, direzioni o punti di inizio dei sentieri." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Cinque sistemi di sentieri distinti, un solo punto di ritrovo a Vernal. Diagramma schematico — non in scala, e non mostra percorsi, distanze o punti di inizio dei sentieri.</figcaption>
    </figure>

    <!-- TUTTI I SENTIERI -->
<div class="other-trails-section">
  <h2>Esplori Tutti i Sentieri</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>Tutti i Livelli</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Panoramico e Storico</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Avventura nel Canyon</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Percorso Storico</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Vedute Panoramiche</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/it/booking/'">Prenoti la Sua Avventura Ora</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

// Portuguese variant added P7-P6 (informal "tu" register, mirrors FR
// structure 1:1 — translated from English, not from French). "Dinosaur
// Country" -> "Terra dos Dinossauros" per the locked glossary's
// fixed-phrase entry. YouTube iframe `title` attributes ("Doc's Beach
// Vernal Utah") are proper nouns only — kept verbatim.
const PT = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/pt/">Início</a>
        <span>&#8250;</span>
        <span class="current">Trilhos</span>
      </nav>
      <div class="status-badge" style="animation:none;">Guia de Trilhos</div>
      <h1 class="trail-hero-title">Os Nossos Trilhos</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} avaliações do Google</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>Para Todas as Idades</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>Fauna Selvagem e Petróglifos</span></div>
      </div>
    </div>
  </div>

  <!-- PRINCIPAL -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- CARROSSEL DOC'S BEACH -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Imagens reais do backcountry de Vernal — sem filtros.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Vídeo anterior">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Vídeo seguinte">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + BARRA LATERAL -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Cinco Trilhos Lendários na Terra dos Dinossauros de Utah</h2>
        <div class="section-divider"></div>
        <p>A Adventure Tours Vernal oferece cinco tours guiados de trilhos UTV através de alguns dos backcountry mais espetaculares da Uintah Basin. Quer estejas à procura de vistas de canyon deslumbrantes, petróglifos antigos ou encontros com a fauna selvagem, há um trilho para cada aventureiro.</p>
        <p>Todos os tours são guiados pelo Dave e pela Trudy Wilson a bordo de Kawasaki KRX 1000 side-by-side — construídos para conforto, potência e segurança. Desde as areias ribeirinhas de Doc's Beach até aos panoramas do topo da crista de Asphalt Ridge, cada passeio é uma experiência que não vais esquecer.</p>
        <p>Fica atento a águias-reais, águias-de-cabeça-branca, corujas, águias-pesqueiras, falcões, veados e até pumas pelo caminho — o backcountry de Vernal está repleto de fauna selvagem em cada curva.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Destaques do Trilho</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Águias-Reais e de Cabeça Branca</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Corujas, Águias-Pesqueiras e Falcões</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Veados e Pumas</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Petróglifos Antigos</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Miradouros Panorâmicos</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Vistas do Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Ideal para Famílias</span></li>
        </ul>
        <a href="/pt/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Reserva um Trilho</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- VÍDEO PROMOCIONAL — MOLDURA 3D -->
    <div class="promo-video-section">
      <h2>5 Trilhos. 5 Aventuras. 1 Lugar Extraordinário.</h2>
      <p>Descobre tudo o que o backcountry de Vernal tem para oferecer.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- GALERIA DE FOTOS -->
    <div class="photo-gallery-section">
      <h2>Um vislumbre do terreno, da paisagem e da aventura que te esperam nos trilhos.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Tour guiado de UTV em Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Trilho de UTV todo-o-terreno em Doc's Beach, Vernal Utah">
        </div>

      </div>
    </div>

    <!-- CHAMADA PARA AÇÃO -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">A AVENTURA ESPERA-TE</span>
      <h3>Pronto para Percorrer os Trilhos?</h3>
      <p>Cinco destinos lendários. Reserva o teu tour guiado hoje e deixa que o Dave e a Trudy Wilson te mostrem do que se trata o backcountry de Vernal.</p>
      <div class="cta-buttons">
        <a href="/pt/booking/" class="cta-button primary">Reserva a Tua Aventura</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- MAPA DE ORIENTAÇÃO DOS SISTEMAS DE TRILHOS -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Cada passeio da Adventure Tours Vernal começa num único ponto de encontro na cidade e segue para um de cinco sistemas de trilhos distintos, cada um com o seu próprio terreno e carácter. O diagrama abaixo mostra como os cinco se relacionam antes de os explorares um a um.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Diagrama esquemático dos cinco sistemas de trilhos de UTV da Adventure Tours Vernal — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge e Outlaw Trail — dispostos como raios etiquetados à volta de um ponto central de encontro dos tours em Vernal, Utah. Mostra apenas os sistemas de trilhos e o seu ponto de partida comum, não está desenhado à escala e não mostra rotas, distâncias, direções ou localizações de início de trilho." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Cinco sistemas de trilhos distintos, um único ponto de encontro em Vernal. Diagrama esquemático — sem escala, e não mostra rotas, distâncias ou localizações de início de trilho.</figcaption>
    </figure>

    <!-- TODOS OS TRILHOS -->
<div class="other-trails-section">
  <h2>Explora Todos os Trilhos</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>Todos os Níveis</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Panorâmico e Histórico</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Aventura no Canyon</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Rota Histórica</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Vistas Panorâmicas</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/pt/booking/'">Reserva a Tua Aventura Agora</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

const FR = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/fr/">Accueil</a>
        <span>&#8250;</span>
        <span class="current">Sentiers</span>
      </nav>
      <div class="status-badge" style="animation:none;">Guide des Sentiers</div>
      <h1 class="trail-hero-title">Nos Sentiers</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} avis Google</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>Pour Tous les Âges</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>Faune et Pétroglyphes</span></div>
      </div>
    </div>
  </div>

  <!-- PRINCIPAL -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- CAROUSEL DOC'S BEACH -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Des images authentiques du backcountry de Vernal — sans filtre.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Vidéo précédente">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Vidéo suivante">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + BARRE LATÉRALE -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Cinq Sentiers Légendaires en Terre des Dinosaures de l'Utah</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernal propose cinq tours guidés en UTV à travers l'un des backcountry les plus spectaculaires de l'Uintah Basin. Que vous recherchiez de superbes vues sur les canyons, d'anciens pétroglyphes ou des rencontres avec la faune, il y a un sentier pour chaque aventurier.</p>
        <p>Tous les tours sont guidés par Dave et Trudy Wilson à bord de side-by-side Kawasaki KRX 1000 — conçus pour le confort, la puissance et la sécurité. Des sables riverains de Doc's Beach aux panoramas de crête d'Asphalt Ridge, chaque sortie est une expérience que vous n'oublierez pas.</p>
        <p>Gardez l'œil ouvert pour les aigles royaux, les pygargues à tête blanche, les hiboux, les balbuzards, les faucons, les cerfs et même les pumas en chemin — le backcountry de Vernal grouille de faune à chaque tournant.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Points Forts du Sentier</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Aigles Royaux et Pygargues à Tête Blanche</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Hiboux, Balbuzards et Faucons</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Cerfs et Pumas</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Pétroglyphes Anciens</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Points de Vue Panoramiques</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Vue sur le Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Idéal pour les Familles</span></li>
        </ul>
        <a href="/fr/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Réserver un Sentier</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- VIDÉO PROMOTIONNELLE — CADRE 3D -->
    <div class="promo-video-section">
      <h2>5 Sentiers. 5 Aventures. 1 Lieu Extraordinaire.</h2>
      <p>Découvrez un aperçu de tout ce que le backcountry de Vernal a à offrir.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- GALERIE PHOTO -->
    <div class="photo-gallery-section">
      <h2>Un aperçu du terrain, du paysage et de l'aventure qui vous attendent sur les sentiers.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Tour guidé en UTV à Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Sentier UTV hors-piste à Doc's Beach, Vernal Utah">
        </div>

      </div>
    </div>

    <!-- APPEL À L'ACTION -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">L'AVENTURE VOUS ATTEND</span>
      <h3>Prêt à Prendre les Sentiers&nbsp;?</h3>
      <p>Cinq destinations légendaires. Réservez votre tour guidé dès aujourd'hui et laissez Dave et Trudy Wilson vous montrer ce qu'est le backcountry de Vernal.</p>
      <div class="cta-buttons">
        <a href="/fr/booking/" class="cta-button primary">Réservez Votre Aventure</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- CARTE D'ORIENTATION DES SYSTÈMES DE SENTIERS -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Chaque sortie Adventure Tours Vernal débute à un point de départ unique en ville et se dirige vers l'un des cinq systèmes de sentiers distincts, chacun avec son propre terrain et son propre caractère. Le schéma ci-dessous montre comment les cinq se relient avant que vous ne les exploriez un par un.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Schéma des cinq systèmes de sentiers en UTV d'Adventure Tours Vernal — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge et Outlaw Trail — disposés en rayons étiquetés autour d'un point de départ central des tours à Vernal, Utah. Il montre uniquement les systèmes de sentiers et leur point de départ commun, n'est pas dessiné à l'échelle et ne montre aucun itinéraire, distance, direction ou emplacement de départ de sentier." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Cinq systèmes de sentiers distincts, un seul point de départ à Vernal. Schéma — non à l'échelle, et ne montre aucun itinéraire, distance ou emplacement de départ de sentier.</figcaption>
    </figure>

    <!-- TOUS LES SENTIERS -->
<div class="other-trails-section">
  <h2>Explorez Tous les Sentiers</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>Tous Niveaux</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Pittoresque et Historique</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Aventure en Canyon</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Itinéraire Historique</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Vues Panoramiques</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/fr/booking/'">Réservez Votre Aventure Maintenant</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

// German variant added P9A (informal "du" register, mirrors PT structure
// 1:1 — PT is the closer register match). "Dinosaur Country" -> "Land der
// Dinosaurier" per the locked glossary's fixed-phrase entry. "trail" is
// split by activity here: "Piste" throughout (UTV context). backcountry
// kept as the English loanword "das Backcountry". YouTube iframe `title`
// attributes ("Doc's Beach Vernal Utah") are proper nouns only — kept
// verbatim.
const DE = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/de/">Start</a>
        <span>&#8250;</span>
        <span class="current">Pisten</span>
      </nav>
      <div class="status-badge" style="animation:none;">Pisten-Guide</div>
      <h1 class="trail-hero-title">Unsere Pisten</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} Google-Bewertungen</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal, Utah</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>Alle Altersgruppen Willkommen</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>Wildtiere &amp; Petroglyphen</span></div>
      </div>
    </div>
  </div>

  <!-- HAUPTBEREICH -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- DOC'S BEACH KARUSSELL -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>Echte Fahrten aus Vernals Backcountry — ganz ohne Filter.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="Vorheriges Video">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="Nächstes Video">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + SEITENLEISTE -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>Fünf Legendäre Pisten im Land der Dinosaurier in Utah</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernal bietet fünf geführte UTV-Pistentouren durch einige der spektakulärsten Backcountry-Gebiete im Uintah Basin. Ob du atemberaubende Canyon-Ausblicke, uralte Petroglyphen oder Begegnungen mit Wildtieren suchst — hier findet jeder Abenteurer die passende Piste.</p>
        <p>Alle Touren werden von Dave und Trudy Wilson auf Kawasaki KRX 1000 Side-by-Sides geführt — gebaut für Komfort, Kraft und Sicherheit. Von den Flusssanden am Doc's Beach bis zu den Panoramen auf dem Bergkamm von Asphalt Ridge ist jede Fahrt ein Erlebnis, das du nicht vergessen wirst.</p>
        <p>Halte unterwegs Ausschau nach Steinadlern, Weißkopfseeadlern, Eulen, Fischadlern, Falken, Hirschen und sogar Pumas — Vernals Backcountry steckt an jeder Kurve voller Wildtiere.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>Pisten-Highlights</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>Stein- &amp; Weißkopfseeadler</span></li>
          <li><span class="hl-icon">&#129417;</span><span>Eulen, Fischadler &amp; Falken</span></li>
          <li><span class="hl-icon">&#129420;</span><span>Hirsche &amp; Pumas</span></li>
          <li><span class="hl-icon">&#129704;</span><span>Uralte Petroglyphen</span></li>
          <li><span class="hl-icon">&#127956;</span><span>Aussichtspunkte</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Ausblicke auf den Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>Familienfreundlich</span></li>
        </ul>
        <a href="/de/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">Piste Buchen</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- PROMO-VIDEO — 3D-RAHMEN -->
    <div class="promo-video-section">
      <h2>5 Pisten. 5 Abenteuer. 1 Außergewöhnlicher Ort.</h2>
      <p>Bekomme einen Vorgeschmack auf alles, was Vernals Backcountry zu bieten hat.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- FOTOGALERIE -->
    <div class="photo-gallery-section">
      <h2>Ein Einblick in das Gelände, die Landschaft und das Abenteuer, das auf den Pisten auf dich wartet.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Geführte UTV-Tour am Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Doc's Beach Offroad-UTV-Piste, Vernal Utah">
        </div>

      </div>
    </div>

    <!-- CTA -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">DAS ABENTEUER WARTET</span>
      <h3>Bereit für die Pisten?</h3>
      <p>Fünf legendäre Ziele. Buche noch heute deine geführte Tour und lass dir von Dave und Trudy Wilson zeigen, was Vernals Backcountry ausmacht.</p>
      <div class="cta-buttons">
        <a href="/de/booking/" class="cta-button primary">Buche dein Abenteuer</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- ORIENTIERUNGSKARTE DER PISTENSYSTEME -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Jede Tour von Adventure Tours Vernal startet an einem einzigen Treffpunkt in der Stadt und führt zu einem von fünf unterschiedlichen Pistensystemen, jedes mit eigenem Gelände und eigenem Charakter. Das Diagramm unten zeigt, wie die fünf zusammenhängen, bevor du sie einzeln erkundest.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Schematisches Diagramm der fünf UTV-Pistensysteme von Adventure Tours Vernal — Doc's Beach, Moonshine Arch, Ashley Gorge, Asphalt Ridge und Outlaw Trail — dargestellt als beschriftete Speichen rund um einen zentralen Treffpunkt der Touren in Vernal, Utah. Es zeigt nur die Pistensysteme und ihren gemeinsamen Ausgangspunkt, ist nicht maßstabsgetreu und zeigt keine Routen, Entfernungen, Richtungen oder Ausgangspunkte der einzelnen Pisten." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">Fünf unterschiedliche Pistensysteme, ein Treffpunkt in Vernal. Schematisches Diagramm — nicht maßstabsgetreu, ohne Routen, Entfernungen oder Ausgangspunkte der einzelnen Pisten.</figcaption>
    </figure>

    <!-- ALLE PISTEN -->
<div class="other-trails-section">
  <h2>Alle Pisten Entdecken</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>Alle Erfahrungsstufen</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>Landschaftlich &amp; Historisch</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>Canyon-Abenteuer</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>Historische Route</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>Panoramablicke</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/de/booking/'">Buche Jetzt Dein Abenteuer</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

const JA = `

  <!-- ヒーロー -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/ja/">ホーム</a>
        <span>&#8250;</span>
        <span class="current">トレイル</span>
      </nav>
      <div class="status-badge" style="animation:none;">トレイルガイド</div>
      <h1 class="trail-hero-title">私たちのトレイル</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count}件のGoogleレビュー</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>ユタ州バーナル</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>全年齢歓迎</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>野生動物 &amp; 岩絵</span></div>
      </div>
    </div>
  </div>

  <!-- メイン -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- DOC'S BEACH カルーセル -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>バーナルのバックカントリーを走る、ありのままの映像です — 加工は一切ありません。</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="前の動画">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="次の動画">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- イントロ + サイドバー -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>ユタ州の恐竜の国を走る、5つの伝説的なトレイル</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernalでは、Uintah Basinでも屈指の絶景バックカントリーをめぐる、ガイド付きUTVトレイルツアーを5コースご用意しています。雄大な峡谷の眺め、古代の岩絵、野生動物との出会い — 何をお目当てにいらしても、あなたにぴったりのトレイルが見つかります。</p>
        <p>すべてのツアーは、DaveとTrudy WilsonがKawasaki KRX 1000のサイドバイサイドでご案内します — 快適性、パワー、安全性を考えて選び抜いた1台です。Doc's Beachの川沿いの砂地から、Asphalt Ridgeの尾根から望むパノラマまで、どのツアーも忘れられない体験になります。</p>
        <p>道中は、イヌワシ、ハクトウワシ、フクロウ、ミサゴ、ハヤブサ、シカ、さらにはピューマにもご注目ください — バーナルのバックカントリーは、曲がるたびに野生動物の気配にあふれています。</p>
      </div>

      <div class="trail-highlights-box">
        <h3>トレイルの見どころ</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>イヌワシ &amp; ハクトウワシ</span></li>
          <li><span class="hl-icon">&#129417;</span><span>フクロウ、ミサゴ &amp; ハヤブサ</span></li>
          <li><span class="hl-icon">&#129420;</span><span>シカ &amp; ピューマ</span></li>
          <li><span class="hl-icon">&#129704;</span><span>古代の岩絵</span></li>
          <li><span class="hl-icon">&#127956;</span><span>絶景の展望ポイント</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Green Riverの眺め</span></li>
          <li><span class="hl-icon">&#128106;</span><span>ファミリー向け</span></li>
        </ul>
        <a href="/ja/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">トレイルを予約する</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- プロモーション動画 — 3Dフレーム -->
    <div class="promo-video-section">
      <h2>5つのトレイル。5つの冒険。1つの特別な場所。</h2>
      <p>バーナルのバックカントリーが持つ魅力のすべてを、ひと足先にご覧ください。</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- フォトギャラリー -->
    <div class="photo-gallery-section">
      <h2>トレイルであなたを待つ地形、風景、そして冒険をひと目でご紹介します。</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Doc's Beachのガイド付きUTVツアー — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Doc's BeachのオフロードUTVトレイル、ユタ州バーナル">
        </div>

      </div>
    </div>

    <!-- CTA -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">冒険が待っています</span>
      <h3>トレイルへ出かける準備はできましたか？</h3>
      <p>伝説的な行き先が5つ。今日ガイド付きツアーをご予約いただければ、DaveとTrudy Wilsonがバーナルのバックカントリーの魅力をたっぷりお見せします。</p>
      <div class="cta-buttons">
        <a href="/ja/booking/" class="cta-button primary">冒険を予約する</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- トレイルシステムの位置関係図 -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">Adventure Tours Vernalのツアーはすべて、町にある1か所の集合場所から出発し、それぞれ地形も個性も異なる5つのトレイルシステムのいずれかへ向かいます。下の図は、5つを一つずつご紹介する前に、その関係を示したものです。</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Adventure Tours Vernalの5つのUTVトレイルシステム — Doc's Beach、Moonshine Arch、Ashley Gorge、Asphalt Ridge、Outlaw Trail — を、ユタ州バーナルの中心にあるツアー集合場所のまわりにラベル付きのスポークとして配置した模式図。トレイルシステムと共通の出発地点のみを示したもので、縮尺は正確ではなく、ルート、距離、方角、トレイルヘッドの位置は示していません。" width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">5つの異なるトレイルシステムと、バーナルの1か所の集合場所。模式図です — 縮尺は正確ではなく、ルート、距離、トレイルヘッドの位置は示していません。</figcaption>
    </figure>

    <!-- すべてのトレイル -->
<div class="other-trails-section">
  <h2>すべてのトレイルを見る</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>全レベル対応</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>絶景 &amp; 歴史</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>峡谷の冒険</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>歴史ある道</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>パノラマの眺め</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/ja/booking/'">今すぐ冒険を予約する</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

const ZH = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="Breadcrumb">
        <a href="/zh/">首页</a>
        <span>&#8250;</span>
        <span class="current">越野路线</span>
      </nav>
      <div class="status-badge" style="animation:none;">越野路线攻略</div>
      <h1 class="trail-hero-title">我们的越野路线</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} 条 Google 评价</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal，犹他州</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>欢迎所有年龄段</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>野生动物 &amp; 岩画</span></div>
      </div>
    </div>
  </div>

  <!-- MAIN -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- DOC'S BEACH CAROUSEL -->
    <div class="docs-beach-section">
      <h2>Doc's Beach Vernal Utah</h2>
      <p>来自 Vernal 荒野的真实骑行画面——无需任何滤镜。</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="上一个视频">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="下一个视频">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + SIDEBAR -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>犹他州恐龙之乡的五条传奇越野路线</h2>
        <div class="section-divider"></div>
        <p>Adventure Tours Vernal 提供五条 UTV 越野路线导览游，带你穿越 Uintah Basin 最壮丽的部分荒野。无论你追寻的是开阔的峡谷美景、古老的岩画，还是与野生动物的相遇，每一位探险者都能找到适合自己的路线。</p>
        <p>所有行程都由 Dave 和 Trudy Wilson 驾驶 Kawasaki KRX 1000 并排越野车带队——这款车专为舒适、动力和安全而打造。从 Doc's Beach 的河畔沙地，到 Asphalt Ridge 山脊之巅的全景，每一次骑行都是你难以忘怀的体验。</p>
        <p>一路上请留意金雕、白头海雕、猫头鹰、鱼鹰、隼、鹿，甚至美洲狮——Vernal 的荒野每转过一个弯都充满了野生动物的生机。</p>
      </div>

      <div class="trail-highlights-box">
        <h3>越野路线亮点</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>金雕 &amp; 白头海雕</span></li>
          <li><span class="hl-icon">&#129417;</span><span>猫头鹰、鱼鹰 &amp; 隼</span></li>
          <li><span class="hl-icon">&#129420;</span><span>鹿 &amp; 美洲狮</span></li>
          <li><span class="hl-icon">&#129704;</span><span>古老的岩画</span></li>
          <li><span class="hl-icon">&#127956;</span><span>观景点</span></li>
          <li><span class="hl-icon">&#127754;</span><span>Green River 美景</span></li>
          <li><span class="hl-icon">&#128106;</span><span>适合全家</span></li>
        </ul>
        <a href="/zh/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">预订越野路线</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; (435) 219-9447</a>
      </div>
    </div>



    <!-- PROMO VIDEO — 3D FRAME -->
    <div class="promo-video-section">
      <h2>5 条越野路线。5 次冒险。1 个非凡之地。</h2>
      <p>抢先感受 Vernal 荒野所能带来的一切。</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- PHOTO GALLERY -->
    <div class="photo-gallery-section">
      <h2>抢先一览越野路线上等待你的地形、风景与冒险。</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="Doc's Beach 的 UTV 导览游 — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="Doc's Beach 越野 UTV 路线，Vernal，犹他州">
        </div>

      </div>
    </div>

    <!-- CTA -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">冒险在等你</span>
      <h3>准备好出发上路了吗？</h3>
      <p>五个传奇目的地。今天就预订你的导览游，让 Dave 和 Trudy Wilson 带你领略 Vernal 荒野的全部魅力。</p>
      <div class="cta-buttons">
        <a href="/zh/booking/" class="cta-button primary">预订你的冒险</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; (435) 219-9447</a>
      </div>
    </div>

    <!-- TRAIL SYSTEMS ORIENTATION MAP -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">每一次 Adventure Tours Vernal 的骑行都从镇上同一个集合点出发，前往五个各具特色的越野路线系统之一，每一个都有自己独特的地形与个性。下方的示意图展示了这五者之间的关系，让你在逐一探索之前先有个整体的了解。</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="Adventure Tours Vernal 五个 UTV 越野路线系统——Doc's Beach、Moonshine Arch、Ashley Gorge、Asphalt Ridge 和 Outlaw Trail——以带标签的辐条形式，环绕在位于中心的 Vernal，犹他州 行程集合点周围的示意图。图中仅展示这些越野路线系统及其共同的出发地点，并非按比例绘制，也未显示任何路线、距离、方向或登山口位置。" width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">五个各具特色的越野路线系统，一个 Vernal 集合点。示意图——并非按比例绘制，也未显示任何路线、距离或登山口位置。</figcaption>
    </figure>

    <!-- ALL TRAILS -->
<div class="other-trails-section">
  <h2>探索所有越野路线</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>适合所有水平</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>风景 &amp; 历史</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>峡谷冒险</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>历史路线</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>全景视野</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/booking/'">立即预订你的冒险</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

// AR — AR-2 Phase F batch 4. Built by an ASSERTED TRANSFORM of the English literal, not retyped:
// every prose replacement had to match a stated occurrence count or the transform refused to run,
// and the 21 carousel iframes, their titles, the dots and ${DOCS_BEACH_CAROUSEL_JS} were proven
// byte-identical afterwards (24 iframes, 21 dots, identical YouTube id sequence). Retyping 200
// lines of near-identical embed markup by hand is exactly where a silent divergence would hide.
//
// ⚠ THIS PAGE CARRIES 24 IFRAMES / 21 DISTINCT VIDEOS, so it is §5.1 deliverable 3: an
// i18n-gates/4m-media.json pages entry. Gate 4m is blind to a NEW route by design, so the first
// build is EXPECTED to go red here exactly as batch 2 did on /ar/about/. That is the contract
// working, not a regression, and --emit-baseline prints only the pages map — merge, never
// overwrite (§5.3).
//
// The 21 iframe title attributes stay ENGLISH, following the zh precedent: they name the video,
// which a reader matches against YouTube itself.
const AR = `

  <!-- HERO -->
  <div class="trail-hero">
    <div class="trail-hero-video-bg">
  <iframe
  src="https://www.youtube.com/embed/YQVFzCTh4m4?autoplay=1&mute=1&loop=1&playlist=YQVFzCTh4m4&controls=0&showinfo=0&rel=0&playsinline=1"
  frameborder="0"
  allow="autoplay; encrypted-media"
  allowfullscreen>
</iframe>
</div>
    <div class="trail-hero-overlay"></div>
    <div class="trail-hero-content">
      <nav class="trail-breadcrumb" aria-label="مسار التنقّل">
        <a href="/">الرئيسية</a>
        <span>&#8250;</span>
        <span class="current">المسارات</span>
      </nav>
      <div class="status-badge" style="animation:none;">دليل المسارات</div>
      <h1 class="trail-hero-title">مساراتنا</h1>
      <div style="margin-top:14px;"><span style="display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid rgba(255,255,255,0.5);border-radius:999px;background:rgba(0,0,0,0.35);font-size:0.95rem;color:#fff;"><span aria-hidden="true" style="color:#f5c451;letter-spacing:1px;">★★★★★</span> <span><strong>${SITE.rating.value}</strong> &middot; ${SITE.rating.count} مراجعة على Google</span></span></div>
      <div class="trail-hero-meta">
        <div class="trail-hero-meta-item"><span>&#128205;</span><span>Vernal بولاية يوتا</span></div>
        <div class="trail-hero-meta-item"><span>&#128106;</span><span>نرحّب بكل الأعمار</span></div>
        <div class="trail-hero-meta-item"><span>&#129413;</span><span>حياة برّية ونقوش صخرية</span></div>
      </div>
    </div>
  </div>

  <!-- MAIN -->
  <div class="trail-main">

    ${REVIEWS_SLOT}

      <!-- DOC'S BEACH CAROUSEL -->
    <div class="docs-beach-section">
      <h2>مسار Doc's Beach في Vernal بولاية يوتا</h2>
      <p>جولات حقيقية من المناطق النائية حول Vernal، بلا أي فلاتر.</p>

      <div class="docs-beach-carousel">
        <button class="docs-beach-carousel-btn prev" aria-label="الفيديو السابق">&#8249;</button>

        <div class="docs-beach-carousel-track-wrap">
          <div class="docs-beach-carousel-track">

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/U4RogvmCLFU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/keP0VM7arfU" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/zVhDfvb3W3U" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/NHmuaQLcenk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Pld_Ud8Vg58" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_28bv0vq_OY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/guQRW68vlIQ" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/IfIEozbAWXc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/c0Ikw96DuUk" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/Qpqn3COiM-c" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/vEX-XavayK8" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/LsqbwVkwrbw" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/YQVFzCTh4m4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/BHOABkrNnnE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/tC9hDT--vNE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/_GEkyZvT1NY" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/9o5CePPqr9k" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/AkBqq7C6XhM" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/0j4NYKi5rl4" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/oXR3mkEPxQc" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>

            <div class="docs-beach-carousel-slide">
              <div class="docs-beach-portrait-frame">
                <div class="docs-beach-portrait-screen">
                  <iframe src="https://www.youtube.com/embed/ugR79DX2CHE" title="Doc's Beach Vernal Utah" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>
                </div>
              </div>
            </div>


          </div>
        </div>

        <button class="docs-beach-carousel-btn next" aria-label="الفيديو التالي">&#8250;</button>
      </div>

      <div class="docs-beach-carousel-dots">
        <button class="docs-beach-dot active" data-index="0"></button>
        <button class="docs-beach-dot" data-index="1"></button>
        <button class="docs-beach-dot" data-index="2"></button>
        <button class="docs-beach-dot" data-index="3"></button>
        <button class="docs-beach-dot" data-index="4"></button>
        <button class="docs-beach-dot" data-index="5"></button>
        <button class="docs-beach-dot" data-index="6"></button>
        <button class="docs-beach-dot" data-index="7"></button>
        <button class="docs-beach-dot" data-index="8"></button>
        <button class="docs-beach-dot" data-index="9"></button>
        <button class="docs-beach-dot" data-index="10"></button>
        <button class="docs-beach-dot" data-index="11"></button>
        <button class="docs-beach-dot" data-index="12"></button>
        <button class="docs-beach-dot" data-index="13"></button>
        <button class="docs-beach-dot" data-index="14"></button>
        <button class="docs-beach-dot" data-index="15"></button>
        <button class="docs-beach-dot" data-index="16"></button>
        <button class="docs-beach-dot" data-index="17"></button>
        <button class="docs-beach-dot" data-index="18"></button>
        <button class="docs-beach-dot" data-index="19"></button>
        <button class="docs-beach-dot" data-index="20"></button>
      </div>
    </div>

    <!-- INTRO + SIDEBAR -->
    <div class="trail-intro">
      <div class="trail-intro-text">
        <h2>خمسة مسارات أسطورية في أرض الديناصورات بولاية يوتا</h2>
        <div class="section-divider"></div>
        <p>تقدّم شركة Adventure Tours Vernal خمس جولات UTV مُرشَدة عبر بعض من أبدع المناطق النائية في Uintah Basin. وسواء كنت تسعى وراء إطلالات الأخاديد الممتدّة أو النقوش الصخرية القديمة أو لقاءات الحياة البرّية، فثمّة مسار يناسب كل مغامر.</p>
        <p>ويقود Dave and Trudy Wilson جميع الجولات على متن مركبات Kawasaki KRX 1000 بمقعدين، المصمّمة للراحة والقوة والسلامة. ومن رمال ضفاف النهر في Doc's Beach إلى بانوراما القمم في Asphalt Ridge، كل جولة تجربة لا تُنسى.</p>
        <p>وأبقِ عينيك مفتوحتين على العقاب الذهبي والعقاب الأصلع والبوم والعقاب النسّاري والصقر والغزلان، بل وأسد الجبل في الطريق، فالمناطق النائية حول Vernal تنبض بالحياة البرّية عند كل منعطف.</p>
      </div>

      <div class="trail-highlights-box">
        <h3>أبرز ما في المسارات</h3>
        <ul class="highlight-list">
          <li><span class="hl-icon">&#129413;</span><span>العقاب الذهبي والأصلع</span></li>
          <li><span class="hl-icon">&#129417;</span><span>البوم والعقاب النسّاري والصقر</span></li>
          <li><span class="hl-icon">&#129420;</span><span>الغزلان وأسد الجبل</span></li>
          <li><span class="hl-icon">&#129704;</span><span>نقوش صخرية قديمة</span></li>
          <li><span class="hl-icon">&#127956;</span><span>مطلّات خلابة</span></li>
          <li><span class="hl-icon">&#127754;</span><span>إطلالات على Green River</span></li>
          <li><span class="hl-icon">&#128106;</span><span>مناسب للعائلات</span></li>
        </ul>
        <a href="/ar/booking/" class="tour-book-btn" style="display:block;text-align:center;margin-bottom:12px;">احجز مسارًا</a>
        <a href="tel:435-219-9447" class="call-sidebar-btn">&#128222; <bdi>(435) 219-9447</bdi></a>
      </div>
    </div>

  

    <!-- PROMO VIDEO — 3D FRAME -->
    <div class="promo-video-section">
      <h2>خمسة مسارات. خمس مغامرات. مكان واحد استثنائي.</h2>
      <p>تذوّق طرفًا من كل ما تقدّمه المناطق النائية حول Vernal.</p>
      <div class="promo-video-3d-wrap">
        <div class="promo-video-frame">
          <div class="promo-video-screen">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/ugR79DX2CHE?si=8geOb3H2XYk8Q-js" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>

   <!-- PHOTO GALLERY -->
    <div class="photo-gallery-section">
      <h2>لمحة عن التضاريس والمشاهد والمغامرة التي تنتظرك على المسارات.</h2>
        <div class="photo-grid">
        <div class="photo-grid-item featured">
          <img src="/images/Docs%20Beach.webp" alt="جولة UTV مُرشَدة في مسار Doc's Beach — Adventure Tours Vernal">
        </div>
        <div class="photo-grid-item">
          <img src="/images/Docs Beach 1.webp" alt="مسار UTV الوعر في Doc's Beach بمنطقة Vernal في يوتا">
        </div>
        
      </div>
    </div>

    <!-- CTA -->
    <div class="policy-cta trail-cta" style="position:relative; overflow:hidden;">
  <div class="cta-video-bg">
    <iframe
      src="https://www.youtube.com/embed/U4RogvmCLFU?autoplay=1&mute=1&loop=1&playlist=U4RogvmCLFU&controls=0&showinfo=0&rel=0&playsinline=1"
      frameborder="0"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  </div>
  <div class="cta-video-overlay"></div>
      <span class="trail-cta-watermark">ADVENTURE AWAITS</span>
      <h3>هل أنت مستعدّ للانطلاق إلى المسارات؟</h3>
      <p>خمس وجهات أسطورية. احجز جولتك المُرشَدة اليوم ودع Dave and Trudy Wilson يريانك حقيقة المناطق النائية حول Vernal.</p>
      <div class="cta-buttons">
        <a href="/ar/booking/" class="cta-button primary">احجز مغامرتك</a>
        <a href="tel:435-219-9447" class="cta-button secondary">&#128222; <bdi>(435) 219-9447</bdi></a>
      </div>
    </div>

    <!-- TRAIL SYSTEMS ORIENTATION MAP -->
    <p style="max-width:820px;margin:2rem auto 0;padding:0 1rem;text-align:center;line-height:1.7;">تبدأ كل جولة لدى شركة Adventure Tours Vernal من نقطة تجمّع واحدة في البلدة، ثم تنطلق إلى واحد من خمسة أنظمة مسارات متمايزة، لكلٍّ منها تضاريسه وطابعه. والرسم أدناه يبيّن العلاقة بين الخمسة قبل أن تستكشفها واحدًا واحدًا.</p>

    <figure style="margin:2.5rem auto;max-width:820px;text-align:center;">
      <img src="/images/maps/vernal-utv-trail-systems.svg" alt="رسم تخطيطي لأنظمة مسارات UTV الخمسة لدى شركة Adventure Tours Vernal — Doc's Beach وMoonshine Arch وAshley Gorge وAsphalt Ridge وOutlaw Trail — موزّعة كأسلاك موسومة حول نقطة تجمّع الجولات في Vernal بولاية يوتا. ويبيّن أنظمة المسارات ونقطة انطلاقها المشتركة وحدها، وليس مرسومًا بمقياس ولا يبيّن مسارات أو مسافات أو اتجاهات أو مواقع مداخل." width="1600" height="1200" loading="lazy" decoding="async" />
      <figcaption style="margin-top:0.75rem;font-size:0.9rem;line-height:1.6;color:#6E655C;">خمسة أنظمة مسارات متمايزة، ونقطة تجمّع واحدة في Vernal. رسم تخطيطي، وليس بمقياس رسم، ولا يبيّن مسارات أو مسافات أو مواقع مداخل.</figcaption>
    </figure>

    <!-- ALL TRAILS -->
<div class="other-trails-section">
  <h2>استكشف كل المسارات</h2>
  <div class="other-trails-grid">

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/48.webp');"></div>
      <div class="other-trail-info"><h3>Doc's Beach</h3><span>لجميع المستويات</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/42a.webp');"></div>
      <div class="other-trail-info"><h3>Moonshine Arch</h3><span>مناظر وتاريخ</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/50a.webp');"></div>
      <div class="other-trail-info"><h3>Ashley Gorge</h3><span>مغامرة أخدود</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/51a.webp');"></div>
      <div class="other-trail-info"><h3>Outlaw Trail</h3><span>طريق تاريخي</span></div>
    </div>

    <div class="other-trail-card">
      <div class="other-trail-img" style="background-image:url('/images/52a.webp');"></div>
      <div class="other-trail-info"><h3>Asphalt Ridge</h3><span>إطلالات بانورامية</span></div>
    </div>

  </div>
</div>


  </div><!-- end .trail-main -->

  <div class="mobile-sticky-cta">
    <button onclick="location.href='/ar/booking/'">احجز مغامرتك الآن</button>
  </div>

  <script is:inline>
${DOCS_BEACH_CAROUSEL_JS}
  </script>
`;

/**
 * Locale-aware accessor (P2D pattern; Spanish populated P3A, Italian P6).
 * Every locale without a committed variant falls back to English. Callers
 * that don't need locale awareness keep importing `bodyHtml` directly.
 */
export function getBodyHtml(locale: string = DEFAULT_LOCALE): string {
  if (locale === 'es') return ES;
  if (locale === 'it') return IT;
  if (locale === 'pt') return PT;
  if (locale === 'fr') return FR;
  if (locale === 'de') return DE;
  if (locale === 'zh') return ZH;
  if (locale === 'ja') return JA;
  if (locale === 'ar') return AR;
  return bodyHtml;
}
