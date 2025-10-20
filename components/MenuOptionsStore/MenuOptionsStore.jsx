import { Box, Flex, Skeleton, useBreakpointValue } from "@chakra-ui/react";
import { useKeenSlider } from "keen-slider/react";
import React, { useEffect, useState, useRef } from "react";
import "keen-slider/keen-slider.min.css";
import { connect } from "react-redux";
import { categoriesActions } from "../../store/actions";
import { isEmpty } from "lodash";
import slugify from "slugify";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { filterGpProduct } from "../../utils/filtersPromotion";

// Constantes para cache
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos em ms
const CACHE_KEY_PREFIX = "menu_dallas_categories_";

function MenuOptionsStore({ data, categories, products, getAll, subdomain }) {
  const [isLoading, setIsLoading] = useState(true);
  const [categoriesData, setCategoriesData] = useState([]);
  const [productsData, setProductsData] = useState([]);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const isMobile = useBreakpointValue({ base: true, md: false });
  const sliderRef = useRef(null);
  const initializedRef = useRef(false);
  const cacheKey = `${CACHE_KEY_PREFIX}${data?.user_id}`;
  const primaryColor = data?.primary_color || "#FDBA11";
  const chipActiveColor = primaryColor;
  const chipInactiveBg = "rgba(255, 255, 255, 0.88)";
  const chipInactiveBorder = "1px solid rgba(148, 163, 184, 0.28)";
  const chipTextInactive = "#64748B";
  const chipShadowActive = "0 18px 32px rgba(15, 23, 42, 0.12)";
  const chipShadowInactive = "0 10px 22px rgba(15, 23, 42, 0.06)";

  // Configuração do slider
  const options = {
    initial: 0,
    slides: {
      perView: 2,
      spacing: 28,
    },
    breakpoints: {
      "(max-width: 768px)": {
        slides: {
          perView: 3,
          spacing: 2,
        },
      },
      "(min-width: 769px) and (max-width: 1500px)": {
        slides: {
          perView: 5,
          spacing: 28,
        },
      },
      "(min-width: 1501px) and (max-width: 1920px)": {
        slides: {
          perView: 7,
          spacing: 28,
        },
      },
      "(min-width: 1921px) and (max-width: 3000px)": {
        slides: {
          perView: 10,
          spacing: 28,
        },
      },
    },
    created() {
      setLoaded(true);
    },
  };

  // Inicializar o slider apenas quando os dados estiverem prontos
  const [sliderElement, keenSlider] = useKeenSlider(options, [
    (slider) => {
      sliderRef.current = slider;
    },
  ]);

  // Tenta carregar os dados do cache primeiro
  useEffect(() => {
    const loadCachedData = () => {
      try {
        if (typeof window !== "undefined") {
          const cachedDataStr = localStorage.getItem(cacheKey);
          if (cachedDataStr) {
            const { data: cachedData, timestamp } = JSON.parse(cachedDataStr);

            // Se o cache não expirou, use os dados
            if (Date.now() - timestamp < CACHE_DURATION) {
              setCategoriesData(cachedData);
              setIsLoading(false);
              return true;
            }
          }
        }
      } catch (error) {
        console.error("Error loading cached categories:", error);
      }
      return false;
    };

    // Se não conseguiu carregar do cache, busque os dados
    const hasLoadedFromCache = loadCachedData();

    if (!hasLoadedFromCache && !initializedRef.current) {
      initializedRef.current = true;
      getAll(data.user_id);
    }

    // Configurar evento de scroll
    const handleScroll = () => {
      let header_height = document.getElementById("header")?.clientHeight || 0;
      let header_ref = document.getElementById("ref")?.offsetTop || 0;
      let yOffset = document.documentElement.scrollTop + 60;

      const header = document.getElementById("header");
      const ref = document.getElementById("ref");

      if (header && yOffset >= header_height) {
        header.classList.add("minimized");
      } else if (header) {
        header.classList.remove("minimized");
      }

      if (ref && yOffset >= header_ref) {
        ref.classList.add("minimized");
      } else if (ref) {
        ref.classList.remove("minimized");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data.user_id, getAll, cacheKey]);

  // Processar dados de categorias do Redux e atualizar cache
  useEffect(() => {
    if (categories.items) {
      setCategoriesData(categories.items);
      setIsLoading(false);

      // Atualizar cache
      try {
        if (typeof window !== "undefined") {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({
              data: categories.items,
              timestamp: Date.now(),
            })
          );
        }
      } catch (error) {
        console.error("Error caching categories data:", error);
      }
    }

    if (categories.loading !== undefined) {
      setIsLoading(categories.loading);
    }
  }, [categories, cacheKey]);

  // Processar produtos
  useEffect(() => {
    if (products.items) {
      setProductsData(products.items);
    } else {
      setProductsData([]);
    }
  }, [products]);

  // Atualizar o slider quando os dados estiverem prontos
  useEffect(() => {
    if (loaded && sliderRef.current && categoriesData.length > 0) {
      setTimeout(() => {
        sliderRef.current.update();
      }, 50);
    }
  }, [loaded, categoriesData]);

  // Renderizar skeletons durante o carregamento
  const renderSkeletons = () => {
    return (
      <Flex width="100%" justifyContent="space-around" alignItems="center">
        {Array.from({ length: isMobile ? 3 : 5 }).map((_, i) => (
          <Skeleton
            key={i}
            height="42px"
            width="110px"
            startColor="gray.100"
            endColor="gray.300"
            borderRadius="full"
            boxShadow="0 10px 22px rgba(15, 23, 42, 0.08)"
          />
        ))}
      </Flex>
    );
  };

  return (
    <Box
      id="ref"
      w="100%"
      bg="rgba(248, 250, 252, 0.92)"
      backdropFilter="blur(12px)"
      borderBottom="1px solid rgba(148, 163, 184, 0.16)"
      boxShadow="0 18px 32px rgba(15, 23, 42, 0.12)"
      h="90px"
      display="flex"
      padding={["14px 18px", "16px 48px"]}
      pl={[0, "24px"]}
      pr={[0, "24px"]}
      alignItems="center"
      justifyContent="center"
      transition="all 0.25s ease"
      css={`
        &.minimized {
          position: fixed;
          top: ${isMobile ? "66px" : "88px"};
          z-index: 8;
        }
      `}
    >
      {isLoading ? (
        renderSkeletons()
      ) : (
        <Box
          ref={sliderElement}
          className="keen-slider"
          alignItems="center"
          width="100%"
          visibility={loaded ? "visible" : "hidden"}
        >
          {categoriesData.map(
            (item, key) =>
              (!productsData.length ||
                productsData?.filter((entry) => filterGpProduct(entry, item))
                  .length > 0) && (
                <Box
                  className="keen-slider__slide"
                  key={key}
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                >
                  <AnchorLink
                    offset="300"
                    href={"#" + slugify(item.descricao, { lower: true })}
                    onClick={() => setActive(item.id_grupo)}
                    style={{ textDecoration: "none" }}
                  >
                    <Flex
                      as="span"
                      align="center"
                      justify="center"
                      minW="max-content"
                      px={["18px", "26px"]}
                      py={["10px", "12px"]}
                      fontWeight={600}
                      fontSize={["13px", "15px"]}
                      color={
                        active === item.id_grupo ? "#FFFFFF" : chipTextInactive
                      }
                      bg={
                        active === item.id_grupo
                          ? chipActiveColor
                          : chipInactiveBg
                      }
                      border={
                        active === item.id_grupo ? "none" : chipInactiveBorder
                      }
                      borderRadius="999px"
                      boxShadow={
                        active === item.id_grupo
                          ? chipShadowActive
                          : chipShadowInactive
                      }
                      transition="all 0.2s ease"
                      cursor="pointer"
                      _hover={{
                        transform: "translateY(-2px)",
                        boxShadow:
                          active === item.id_grupo
                            ? "0 24px 40px rgba(253, 186, 17, 0.45)"
                            : "0 16px 30px rgba(15, 23, 42, 0.12)",
                      }}
                    >
                      {item.descricao}
                    </Flex>
                  </AnchorLink>
                </Box>
              )
          )}
        </Box>
      )}
    </Box>
  );
}

function mapState(state) {
  const { categories, products } = state;
  return { categories, products };
}

const actionCreators = {
  getAll: categoriesActions.getAll,
};

export default connect(mapState, actionCreators)(MenuOptionsStore);
