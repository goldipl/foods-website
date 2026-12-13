import "@/sass/main.scss";
import { useMemo, useState } from "react";
import Head from "next/head";
import ExportedImage from "next-image-export-optimizer";
import { LISTING_CARD_IMAGE_SIZES } from "@/utils/imageSizes";
import Link from "next/link";
import { CiInstagram } from "react-icons/ci";
import { eventsData } from "@/data/events/events";
import glutenOffFestival from "../../public/img/events/020_gluten_off_festival_2026.jpg";
import pizzaWorkshop from "../../public/img/events/005_warsztaty_bezglutenowej_pizzy_radom.jpg";
import celiacMeetup from "../../public/img/events/008_spotkanie_celiakow_w_ciachobezcukru_radom.jpg";
import Topbar from "@/components/common/Topbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import CategoryPageHero from "@/components/common/CategoryPageHero";

const EventsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const events = useMemo(() => eventsData.slice().reverse(), []);
  const eventsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(events.length / eventsPerPage));
  const paginatedEvents = events.slice(
    (currentPage - 1) * eventsPerPage,
    currentPage * eventsPerPage,
  );

  return (
    <>
      <Head>
        <title>
          Wydarzenia, warsztaty bezglutenowe i przydatne informacje - Ucz się i
          smakuj | Bezglutenowa Karola
        </title>
        <meta
          name="description"
          content="Bądź na bieżąco z eventami i warsztatami bezglutenowymi. Poznaj nowe receptury, dowiedz się więcej o celiakii i sprawdź moje codzienne menu."
        />
      </Head>
      <header>
        <Topbar />
        <Header />
      </header>
      <main>
        <CategoryPageHero
          eyebrow="Wiedza i spotkania"
          title="Wydarzenia,"
          highlight="które łączą."
          description="Sprawdź warsztaty, spotkania i wydarzenia związane z kuchnią bezglutenową oraz życiem z celiakią."
          images={[
            { src: pizzaWorkshop, alt: "Warsztaty bezglutenowej pizzy w Radomiu" },
            { src: glutenOffFestival, alt: "Gluten Off Festiwal 2026" },
            { src: celiacMeetup, alt: "Spotkanie celiaków w Radomiu" },
          ]}
          itemCount={events.length}
          itemLabel="wydarzeń"
          targetId="lista-wydarzen"
        />
        <section id="category-page">
          <div className="section-description">
            <div className="section-title">
              <h1>
                Wydarzenia, warsztaty bezglutenowe i przydatne informacje o
                celiakii – ucz się, smakuj i poznawaj
              </h1>
            </div>
            <div className="section-desc">
              <p>
                Interesujesz się kuchnią bezglutenową, a może niedawno
                zdiagnozowano u Ciebie celiakię? Życie z celiakią to znacznie
                więcej niż tylko zmiana jadłospisu – to nauka czytania etykiet,
                dbanie o bezpieczeństwo w kuchni i całkowita zmiana stylu życia.
                Znajdziesz tutaj nie tylko informacje o nadchodzących
                wydarzeniach, ale przede wszystkim potężną dawkę przydatnej
                wiedzy o tym, jak odnaleźć się w nowej rzeczywistości.
              </p>
              <p>
                Dzielę się z Tobą moimi codziennymi doświadczeniami oraz
                potrawami, które sama przygotowuję i jem na ścisłej diecie
                bezglutenowej. Chcę Ci pokazać, że jedzenie bez glutenu może być
                równie smaczne, różnorodne i w pełni bezpieczne. Moje przepisy
                to dowód na to, że dieta to nie wyrok, ale kulinarna przygoda!
              </p>
              <h2>
                Dlaczego warto uczestniczyć w warsztatach i śledzić wpisy?
              </h2>
              <p>
                Warsztaty kulinarne i wydarzenia branżowe to doskonała
                przestrzeń, w której możemy spotkać się na żywo i uczyć od
                siebie nawzajem. Co zyskasz, będąc częścią tej społeczności?
              </p>
              <ul>
                <li>
                  <strong>Praktyczną wiedzę o celiakii:</strong> dowiesz się,
                  jak unikać zanieczyszczeń krzyżowych i bezpiecznie
                  funkcjonować na co dzień.
                </li>
                <li>
                  <strong>Inspiracje kulinarne:</strong> poznasz moje sprawdzone
                  potrawy bezglutenowe oraz nauczysz się przygotowywać pyszne,
                  zdrowe dania od podstaw.
                </li>
                <li>
                  <strong>Nowe produkty i techniki:</strong> odkryjesz
                  zamienniki tradycyjnych mąk, które ułatwiają gotowanie i
                  pieczenie.
                </li>
                <li>
                  <strong>Wsparcie społeczności:</strong> wymienisz
                  doświadczenia z ludźmi, którzy doskonale rozumieją Twoje
                  codzienne zmagania z dietą.
                </li>
              </ul>
              <p>
                Wydarzenia bezglutenowe to nie tylko warsztaty – to także targi,
                festiwale i spotkania z ekspertami. To idealny moment na
                degustacje, pokazy gotowania i poznawanie certyfikowanych
                produktów.
              </p>
              <p>
                Niezależnie od tego, czy dopiero zaczynasz życie bez glutenu,
                czy jesteś już weteranem – zapraszam Cię do wspólnego odkrywania
                smaków, poszerzania wiedzy i cieszenia się dobrym jedzeniem w
                bezpiecznej atmosferze!
              </p>
            </div>
          </div>

          <div className="listing-v1" id="lista-wydarzen">
            {paginatedEvents.map((event) => (
              <Link
                key={event.id}
                href={event.href}
                className="listing-v1-slot"
                target="_blank"
              >
                <div className="listing-v1-slot__img">
                  <ExportedImage
                    src={event.imgSrc}
                    alt={event.altText}
                    width={400}
                    height={500}
                    loading="lazy"
                    sizes={LISTING_CARD_IMAGE_SIZES}
                  />
                </div>
                <div className="listing-v1-slot__text">
                  <span>{event.description}</span>
                </div>
                <div className="listing-v1-slot__labels">
                  <span className={event.labelClass}>{event.label}</span>
                </div>
                <div className="listing-v1-slot__zoom">
                  <div className="zoom-box">
                    <CiInstagram />
                    <span>Zobacz</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              scrollTargetId="lista-wydarzen"
            />
          )}
          <div className="primary-button">
            <Link href="/" className="primary-button__text">
              Powrót
            </Link>
          </div>
        </section>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default EventsPage;
