import "@/sass/main.scss";
import { useMemo, useState } from "react";
import Head from "next/head";
import ExportedImage from "next-image-export-optimizer";
import { LISTING_CARD_IMAGE_SIZES } from "@/utils/imageSizes";
import Link from "next/link";
import { CiInstagram } from "react-icons/ci";
import { europeanRestaurantsData } from "@/data/restaurants/european-restaurants";
import Topbar from "@/components/common/Topbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Pagination from "@/components/common/Pagination";
import CategoryPageHero from "@/components/common/CategoryPageHero";
import placeCopenhagen from "../../public/img/restaurants/europe/019_kopenhaga_cz1.jpg";
import placeNicosia from "../../public/img/restaurants/europe/011_burger_shop_nikozja_cypr.jpg";
import placeFlorence from "../../public/img/restaurants/europe/009_florencja_cz1.jpg";

const EuropeanRestaurantsData = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const restaurants = useMemo(
    () => europeanRestaurantsData.slice().reverse(),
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
          Restauracje bezglutenowe w Europie - Przewodnik smaków | Bezglutenowa
          Karola
        </title>
        <meta
          name="description"
          content="Odkryj najlepsze restauracje bezglutenowe w całej Europie. Przewodnik po kulinarnych perełkach dla osób na diecie bezglutenowej."
        />
      </Head>
      <header>
        <Topbar />
        <Header />
      </header>
      <main>
        <CategoryPageHero
          eyebrow="Bezglutenowe miejsca w Europie"
          title="Podróżuj dalej,"
          highlight="odkrywaj smaki."
          description="Zaplanuj swoją kolejną podróż i poznaj europejskie restauracje oraz lokale z bezglutenowymi propozycjami."
          images={[
            { src: placeCopenhagen, alt: "Kopenhaga bez glutenu" },
            { src: placeNicosia, alt: "Burger Shop w Nikozji" },
            { src: placeFlorence, alt: "Florencja bez glutenu" },
          ]}
          photoLayout="polaroid"
          itemCount={restaurants.length}
          itemLabel="miejsc"
          targetId="lista-restauracji"
        />
        <section id="category-page">
          <div className="section-description">
            <div className="section-title">
              <h1>
                Restauracje bezglutenowe w Europie – podróż po smakach bez
                ograniczeń
              </h1>
            </div>
            <div className="section-desc">
              <p>
                Planujesz podróż po Europie i zastanawiasz się, gdzie dobrze
                zjeść bez glutenu? Dobrze trafiłeś! Coraz więcej europejskich
                restauracji oferuje pyszne, bezpieczne i różnorodne dania
                bezglutenowe, które pozwalają cieszyć się lokalnymi smakami bez
                obaw. Od włoskiej pasty, przez cypryjskie meze, aż po rumuńskie
                specjały – kuchnia bezglutenowa w Europie zaskakuje bogactwem
                smaków i aromatów.
              </p>
              <h2>
                Dlaczego warto szukać restauracji bezglutenowych w Europie?
              </h2>
              <p>
                Podróżowanie z dietą bezglutenową nie musi być trudne –
                wystarczy wiedzieć, gdzie szukać! W wielu krajach Europy coraz
                popularniejsze są restauracje i kawiarnie, które specjalizują
                się w daniach bez glutenu. Odwiedzając je, możesz:
              </p>
              <ul>
                <li>poznać lokalne kuchnie w wersji bezglutenowej,</li>
                <li>jeść bez stresu i ryzyka kontaktu z glutenem,</li>
                <li>odkrywać nowe smaki i tradycje kulinarne,</li>
                <li>cieszyć się pełnią podróży – zdrowo i bez ograniczeń.</li>
              </ul>
              <p>
                <strong>Włochy</strong> słyną z szerokiego wyboru restauracji
                oferujących bezglutenowe pizze, makarony i desery – to prawdziwy
                raj dla miłośników kuchni śródziemnomorskiej. Na{" "}
                <strong>Cyprze</strong> bezglutenowe meze, grillowane ryby i
                świeże sałatki zachwycą każdego, kto szuka lekkich i naturalnych
                smaków. W <strong>Rumunii</strong> z kolei coraz więcej lokali
                proponuje tradycyjne dania, takie jak sarmale czy ciorbă,
                przygotowane z myślą o osobach unikających glutenu.
              </p>
              <p>
                Europejskie restauracje bezglutenowe udowadniają, że
                podróżowanie z dietą bezglutenową może być prawdziwą kulinarną
                przygodą – smaczną, bezpieczną i pełną niezapomnianych
                doświadczeń.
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

export default EuropeanRestaurantsData;
