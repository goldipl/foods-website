import "@/sass/main.scss";
import { useMemo, useState } from "react";
import Head from "next/head";
import ExportedImage from "next-image-export-optimizer";
import { LISTING_CARD_IMAGE_SIZES } from "@/utils/imageSizes";
import Link from "next/link";
import { CiInstagram } from "react-icons/ci";
import { hotelsData } from "@/data/hotels/hotels";
import Topbar from "@/components/common/Topbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import CategoryPageHero from "@/components/common/CategoryPageHero";

const HotelsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const hotels = useMemo(() => hotelsData.slice().reverse(), []);

  const hotelsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(hotels.length / hotelsPerPage));
  const paginatedHotels = hotels.slice(
    (currentPage - 1) * hotelsPerPage,
    currentPage * hotelsPerPage,
  );

  return (
    <>
      <Head>
        <title>Produkty Bezglutenowe | Bezglutenowa Karola</title>
        <meta
          name="description"
          content="Odkryj najlepsze produkty bezglutenowe dostępne na rynku. Wybierane przez Karolinę - naturalne, zdrowe i smaczne produkty bez glutenu."
        />
      </Head>
      <header>
        <Topbar />
        <Header />
      </header>
      <main>
        <CategoryPageHero
          eyebrow="Noclegi przyjazne diecie bezglutenowej"
          title="Odpocznij spokojnie,"
          highlight="podróżuj bezpiecznie."
          description="Znajdź hotele i pensjonaty, które uwzględniają potrzeby osób na diecie bezglutenowej podczas pobytu."
          emoji="🏨"
          itemCount={hotels.length}
          itemLabel="obiektów"
          targetId="lista-hoteli"
        />
        <section id="category-page">
          <div className="section-description">
            <div className="section-title">
              <h1>
                Hotele i pensjonaty z opcją bezglutenową – raj dla każdego
                celiaka
              </h1>
            </div>
            <div className="section-desc">
              <p>
                Dla osób chorujących na celiakię nawet śladowe ilości glutenu
                mogą być niebezpieczne. Dlatego tak ważne jest wybieranie
                miejsc, które rozumieją potrzeby diety bezglutenowej i dbają o
                bezpieczeństwo przygotowywanych potraw. Profesjonalne hotele i
                pensjonaty bezglutenowe oferują:
              </p>
              <ul>
                <li>oddzielne przygotowywanie posiłków bez glutenu,</li>
                <li>produkty certyfikowane i sprawdzone składniki,</li>
                <li>
                  przeszkolony personel świadomy zasad diety bezglutenowej,
                </li>
                <li>minimalizację ryzyka zanieczyszczenia krzyżowego,</li>
                <li>
                  bezpieczne śniadania, obiady i kolacje dla osób z celiakią.
                </li>
              </ul>
              <p>
                W wielu obiektach dostępne są specjalne strefy śniadaniowe,
                osobne tostery, oznaczone produkty oraz możliwość przygotowania
                indywidualnych posiłków dostosowanych do potrzeb gości. Dzięki
                temu osoby na diecie bezglutenowej mogą podróżować komfortowo i
                bez stresu.
              </p>
              <h2>Bezpieczne wyżywienie podczas urlopu</h2>
              <p>
                Bezpieczna dieta podczas wyjazdu to podstawa dobrego
                samopoczucia. Hotele i pensjonaty przyjazne osobom z celiakią
                coraz częściej współpracują z dietetykami oraz korzystają z
                produktów bezglutenowych najwyższej jakości. W menu można
                znaleźć między innymi świeże pieczywo bezglutenowe, makarony
                kukurydziane i ryżowe, naturalne dania obiadowe, a także desery
                i przekąski bez glutenu.
              </p>
              <p>
                Wybierając sprawdzony hotel bezglutenowy, zyskujesz pewność, że
                każdy posiłek będzie przygotowany z należytą starannością i
                zgodnie z zasadami diety bezglutenowej. To idealne rozwiązanie
                dla rodzin z dziećmi, osób z celiakią oraz wszystkich, którzy
                chcą odpoczywać zdrowo i bezpiecznie.
              </p>
              <p>
                Coraz więcej obiektów noclegowych w Polsce i za granicą oferuje
                kompleksowe podejście do diety bezglutenowej, dzięki czemu
                podróże stają się łatwiejsze, przyjemniejsze i w pełni
                komfortowe dla osób wymagających specjalnego żywienia.
              </p>
            </div>
          </div>

          <div id="lista-hoteli" className="listing-v1">
            {paginatedHotels.map((hotel) => (
              <Link
                key={hotel.id}
                href={hotel.href}
                className="listing-v1-slot"
                target="_blank"
              >
                <div className="listing-v1-slot__img">
                  <ExportedImage
                    src={hotel.imgSrc}
                    alt={hotel.altText}
                    width={400}
                    height={500}
                    loading="lazy"
                    sizes={LISTING_CARD_IMAGE_SIZES}
                  />
                </div>
                <div className="listing-v1-slot__text">
                  <span>{hotel.description}</span>
                </div>
                <div className="listing-v1-slot__labels">
                  <span className={hotel.labelClass}>{hotel.label}</span>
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

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            scrollTargetId="lista-hoteli"
          />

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

export default HotelsPage;
