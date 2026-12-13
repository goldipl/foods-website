import "@/sass/main.scss";
import { useMemo, useState } from "react";
import Head from "next/head";
import ExportedImage from "next-image-export-optimizer";
import { LISTING_CARD_IMAGE_SIZES } from "@/utils/imageSizes";
import Link from "next/link";
import { CiInstagram } from "react-icons/ci";
import { polishRestaurantsData } from "@/data/restaurants/polish-restaurants";
import Topbar from "@/components/common/Topbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import CategoryPageHero from "@/components/common/CategoryPageHero";
import placeKrakow from "../../public/img/restaurants/poland/042_wolna_piekarnia_krakow.jpg";
import placePoznan from "../../public/img/restaurants/poland/026_pizza_naturalna_poznan.jpg";
import placeGdansk from "../../public/img/restaurants/poland/037_hola_tapas_gdansk.jpg";

const PolishRestaurantsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const restaurants = useMemo(
    () => polishRestaurantsData.slice().reverse(),
    [],
  );

  const restaurantsPerPage = 8;
  const totalPages = Math.max(
    1,
    Math.ceil(restaurants.length / restaurantsPerPage),
  );
  const paginatedRestaurants = restaurants.slice(
    (currentPage - 1) * restaurantsPerPage,
    currentPage * restaurantsPerPage,
  );

  return (
    <>
      <Head>
        <title>
          Restauracje bezglutenowe w Polsce - Różnorodne smaki | Bezglutenowa
          Karola
        </title>
        <meta
          name="description"
          content="Mapa restauracji bezglutenowych w Polsce. Znajduj miejsca, gdzie możesz zjeść pysznie bez glutenu w każdym zakątku Polski."
        />
      </Head>
      <header>
        <Topbar />
        <Header />
      </header>
      <main>
        <CategoryPageHero
          eyebrow="Bezglutenowe miejsca w Polsce"
          title="Poznaj Polskę,"
          highlight="smak po smaku."
          description="Odkrywaj restauracje i lokale w Polsce, w których możesz znaleźć bezglutenowe propozycje i zaplanować kolejną kulinarną podróż."
          images={[
            { src: placeKrakow, alt: "Bezglutenowa piekarnia w Krakowie" },
            { src: placePoznan, alt: "Pizza Naturalna w Poznaniu" },
            { src: placeGdansk, alt: "Hola Tapas w Gdańsku" },
          ]}
          photoLayout="stack"
          itemCount={restaurants.length}
          itemLabel="miejsc"
          targetId="lista-restauracji"
        />
        <section id="category-page">
          <div className="section-description">
            <div className="section-title">
              <h1>
                Restauracje bezglutenowe w Polsce – różnorodność smaków bez
                kompromisów
              </h1>
            </div>
            <div className="section-desc">
              <p>
                Szukasz miejsc, gdzie możesz zjeść pysznie i bez glutenu? Dobrze
                trafiłeś! W całej Polsce znajdziesz coraz więcej restauracji
                bezglutenowych – od tradycyjnych polskich, przez włoskie
                pizzerie, aż po aromatyczne indyjskie knajpki czy bary z
                kebabem. Bez względu na to, jaką kuchnię lubisz najbardziej,
                możesz cieszyć się pełnią smaku bez obaw o gluten.
              </p>

              <h2>Dlaczego warto odwiedzać restauracje bezglutenowe?</h2>
              <p>
                Nowoczesne restauracje bezglutenowe w Polsce łączą pasję do
                gotowania z dbałością o zdrowie. Szefowie kuchni wykorzystują
                naturalne, lokalne składniki i wysokiej jakości zamienniki mąk
                pszenicznych, tworząc dania lekkie, aromatyczne i bezpieczne dla
                osób z nietolerancją glutenu. Wybierając takie miejsca, możesz:
              </p>

              <ul>
                <li>
                  odkrywać bezglutenowe wersje ulubionych potraw z różnych stron
                  świata,
                </li>
                <li>
                  mieć pewność, że dania są przygotowywane z troską o zdrowie i
                  jakość,
                </li>
                <li>poznawać nowe interpretacje klasycznych receptur,</li>
                <li>cieszyć się posiłkiem bez ryzyka kontaktu z glutenem.</li>
              </ul>

              <p>
                Od bezglutenowych pierogów i makaronów po curry, pizzę czy
                kebaby – restauracje bezglutenowe w Polsce pokazują, że zdrowe
                jedzenie może być równie pyszne i różnorodne. To doskonały wybór
                dla wszystkich, którzy chcą łączyć świadome odżywianie z pasją
                do odkrywania nowych smaków.
              </p>
            </div>
          </div>

          <div id="lista-restauracji" className="listing-v1">
            {paginatedRestaurants.map((recipe) => (
              <Link
                key={recipe.id}
                href={recipe.href}
                className="listing-v1-slot"
                target="_blank"
              >
                <div className="listing-v1-slot__img">
                  <ExportedImage
                    src={recipe.imgSrc}
                    alt={recipe.altText}
                    width={400}
                    height={500}
                    loading="lazy"
                    sizes={LISTING_CARD_IMAGE_SIZES}
                  />
                </div>
                <div className="listing-v1-slot__text">
                  <span>{recipe.description}</span>
                </div>
                <div className="listing-v1-slot__labels">
                  <span className={recipe.labelClass}>{recipe.label}</span>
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
            scrollTargetId="lista-restauracji"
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

export default PolishRestaurantsPage;
