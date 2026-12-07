import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { bookingUrl } from "./booking";
import { categories, getService, priceLabel, services, type Category } from "./services";

export function SalonExperience({ haircut }: { haircut: ReactNode }) {
  const [category, setCategory] = useState<Category>("cuts");
  const [detailId, setDetailId] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const serviceDialog = useRef<HTMLDialogElement>(null);
  const detail = getService(detailId);
  const detailCategory = categories.find((item) => item.id === detail?.category);

  useEffect(() => {
    if (detailId && !serviceDialog.current?.open) serviceDialog.current?.showModal();
  }, [detailId]);

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % categories.length;
    else if (event.key === "ArrowLeft") next = (index + categories.length - 1) % categories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = categories.length - 1;
    else return;
    event.preventDefault();
    setCategory(categories[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <section className="gallery-section" id="services" aria-labelledby="gallery-title">
        <div className="shell">
          <div className="gallery-heading scroll-in">
            <h2 id="gallery-title">Explore <em>the salon.</em></h2>
            <a className="text-link" href="#service-menu">Full menu <span aria-hidden="true">↓</span></a>
          </div>
          <div className="gallery-grid">
            {categories.map((item) => (
              <a className="gallery-card scroll-in" key={item.id} href="#service-menu" onClick={() => setCategory(item.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.photo} loading="lazy" alt="" />
                <div className="gallery-overlay">
                  <span><strong>{item.label}</strong><small>{services.filter((entry) => entry.category === item.id).length} services</small></span>
                  <span className="gallery-arrow" aria-hidden="true">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="menu-section" id="service-menu" aria-labelledby="menu-title">
        <div className="shell">
          <div className="section-intro scroll-in">
            <h2 id="menu-title">The <em>menu.</em></h2>
            <p>20 services with prices and timings. Pick a category, look through the details and book your slot.</p>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Service categories">
            {categories.map((item, index) => (
              <button type="button" role="tab" key={item.id} id={"tab-" + item.id}
                aria-selected={category === item.id} aria-controls={"panel-" + item.id}
                tabIndex={category === item.id ? 0 : -1}
                ref={(node) => { tabs.current[index] = node; }}
                onClick={() => setCategory(item.id)}
                onKeyDown={(event) => handleTabKeys(event, index)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.photo} loading="lazy" alt="" />
                <span><strong>{item.label}</strong><small>{services.filter((entry) => entry.category === item.id).length} services</small></span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          {categories.map((item) => (
            <div className="catalogue-panel" key={item.id} role="tabpanel" id={"panel-" + item.id} aria-labelledby={"tab-" + item.id} hidden={category !== item.id}>
              <div className="catalogue-heading"><h3>{item.label}</h3><p>{item.note}</p></div>
              <ul className="service-list">
                {services.filter((entry) => entry.category === item.id).map((entry) => (
                  <li key={entry.id} className="service">
                    <h4>{entry.name}</h4>
                    <div className="service-meta"><strong>{priceLabel(entry.price)}</strong><span>{entry.minutes} min</span></div>
                    <p>{entry.description}</p>
                    <div className="service-actions">
                      <a href={bookingUrl(entry.id)} aria-label={"Book " + entry.name} className="service-book">Book <span aria-hidden="true">↗</span></a>
                      <button type="button" className="service-details" onClick={() => setDetailId(entry.id)} aria-label={"Details for " + entry.name}>Details</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <dialog className="detail-dialog" ref={serviceDialog} aria-labelledby="detail-title"
        onClose={() => setDetailId("")} onClick={(event) => { if (event.target === event.currentTarget) serviceDialog.current?.close(); }}>
        {detail && detailCategory && (
          <article className="detail-content">
            <button type="button" className="detail-close" aria-label="Close service details" onClick={() => serviceDialog.current?.close()}>×</button>
            <div className="detail-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detailCategory.photo} alt="" />
            </div>
            <div className="detail-copy">
              <span className="eyebrow">{detailCategory.label}</span>
              <h2 id="detail-title">{detail.name}</h2>
              <div className="service-meta"><strong>{priceLabel(detail.price)}</strong><span>{detail.minutes} min</span></div>
              <p>{detail.description}</p>
              <div className="detail-actions">
                <a className="button button-dark" href={bookingUrl(detail.id)}>Book this service <span aria-hidden="true">↗</span></a>
                {detail.category === "cuts" && <a className="text-link" href="#haircut" onClick={() => serviceDialog.current?.close()}>How we cut <span aria-hidden="true">↓</span></a>}
              </div>
            </div>
          </article>
        )}
      </dialog>
      {haircut}
      <section className="booking-section" id="book" aria-labelledby="book-title">
        <div className="shell booking-grid">
          <div className="booking-intro">
            <span className="eyebrow">APPOINTMENTS</span>
            <h2 id="book-title">Make time<br /> <em>for you.</em></h2>
            <p>Choose an available slot and get a confirmation reference in GlowUp’s booking calendar.</p>
            <dl className="booking-facts">
              <div><dt>Location</dt><dd>Arera Colony, Bhopal</dd></div>
              <div><dt>Online slots</dt><dd>10:00 AM – 7:00 PM IST</dd></div>
              <div><dt>Payment</dt><dd>At the salon</dd></div>
            </dl>
          </div>
          <div className="booking-card booking-success">
            <h3>Choose your appointment</h3>
            <p>See current availability and reserve your time in the GlowUp calendar.</p>
            <a className="button button-dark" href={bookingUrl()}>See available slots <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
