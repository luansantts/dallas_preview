import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { filterGpProduct } from "../../utils/filtersPromotion";
import { useRouter } from "next/router";
import slugify from "slugify";
import { moneyFormat } from "../../utils/moneyFormat";

// Usando as mesmas constantes do MenuOptionsStore
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos em ms
const CACHE_KEY_PREFIX = "menu_dallas_categories_";

function ProductsList({ data, products, categories }) {
  const [categoriesData, setCategoriesData] = useState([]);
  const [productsData, setProductsData] = useState([]);
  const router = useRouter();

  // Carregar categorias do cache ou do estado do Redux
  useEffect(() => {
    // Primeiro, tenta carregar do cache
    const loadCategoriesFromCache = () => {
      try {
        if (typeof window !== "undefined") {
          const cacheKey = `${CACHE_KEY_PREFIX}${data?.user_id}`;
          const cachedDataStr = localStorage.getItem(cacheKey);

          if (cachedDataStr) {
            const { data: cachedData, timestamp } = JSON.parse(cachedDataStr);

            // Se o cache não expirou, use os dados
            if (Date.now() - timestamp < CACHE_DURATION) {
              console.log("ProductsList: Using cached categories data");
              setCategoriesData(cachedData);
              return true;
            }
          }
        }
      } catch (error) {
        console.error("ProductsList: Error loading cached categories:", error);
      }
      return false;
    };

    // Tenta usar o cache primeiro
    const usedCache = loadCategoriesFromCache();

    // Se não tiver cache válido, usa dados do Redux
    if (!usedCache && categories?.items) {
      console.log("ProductsList: Using Redux categories data");
      setCategoriesData(categories.items);
    }
  }, [data?.user_id, categories]);

  // Atualizar dados de produtos quando o Redux mudar
  useEffect(() => {
    if (products.items) {
      setProductsData(products.items);
    } else {
      setProductsData([]);
    }
  }, [products]);

  console.debug("productsData", productsData);

  return (
    <Box
      px={["20px", "40px"]}
      pt="20px"
      pb={["100px", "120px"]}
      bg="transparent"
    >
      {categoriesData.map(
        (cat, keyCat) =>
          productsData?.filter((entry) => filterGpProduct(entry, cat)).length >
            0 && (
            <Box
              mt={["32px", "56px"]}
              key={keyCat}
              id={slugify(cat.descricao, { lower: true })}
            >
              <Text
                fontSize="xl"
                fontWeight={700}
                color="gray.800"
                mb={4}
              >
                {cat.descricao}
              </Text>

              <Flex
                flexDirection="column"
                gap={["16px", "20px"]}
              >
                {productsData
                  ?.filter((entry) => filterGpProduct(entry, cat))
                  ?.map((product, index) => (
                    <Flex
                      key={index}
                      cursor="pointer"
                      transition="0.3s"
                      _hover={{
                        transform: "translateY(-4px)",
                        boxShadow: "0px 20px 45px rgba(31, 30, 45, 0.12)",
                      }}
                      w="100%"
                      borderRadius="2xl"
                      bg="white"
                      boxShadow="0px 18px 36px rgba(31, 30, 45, 0.08)"
                      border="1px solid"
                      borderColor="neutral.100"
                      overflow="hidden"
                      flexDirection={{ base: "column", md: "row" }}
                      onClick={() =>
                        router.push(
                          `/produto/${slugify(product.descricao, {
                            lower: true,
                          })}?g=${product.id_grupo}&p=${product.id_produto}`
                        )
                      }
                    >
                      <Box
                        flex={{ base: "unset", md: "0 0 160px" }}
                        h={{ base: "200px", md: "auto" }}
                        position="relative"
                      >
                        <Image
                          className="imgProdList"
                          src={product.foto_destaque}
                          width={320}
                          height={220}
                          objectFit="cover"
                          style={{
                            width: "100%",
                            height: "100%",
                          }}
                          alt={product.descricao}
                          loader={({ src }) => {
                            return src;
                          }}
                        />
                      </Box>

                      <Box
                        flex="1"
                        p={{ base: 5, md: 6 }}
                        display="flex"
                        flexDirection="column"
                        justifyContent="space-between"
                      >
                        <Box>
                          <Text fontSize="lg" fontWeight={700} color="gray.900">
                            {product.descricao}
                          </Text>
                          {product?.detalhe && (
                            <Text
                              fontSize="sm"
                              color="gray.600"
                              mt={2}
                              noOfLines={{ base: 3, md: 2 }}
                            >
                              {product.detalhe}
                            </Text>
                          )}
                          {product?.serve_qtd_pessoas ? (
                            <Text
                              fontSize="xs"
                              fontWeight={600}
                              color="gray.500"
                              mt={3}
                              textTransform="uppercase"
                              letterSpacing={0.6}
                            >
                              Serve {product?.serve_qtd_pessoas} pessoa
                              {product?.serve_qtd_pessoas > 1 ? "s" : ""}
                            </Text>
                          ) : null}
                        </Box>

                        <Flex
                          align="center"
                          justify="space-between"
                          mt={6}
                          flexWrap="wrap"
                          gap={3}
                        >
                          <Flex align="center" gap={3}>
                            {["P", "O"].indexOf(product.tipo) > -1 && (
                              <Text
                                fontSize="sm"
                                color="gray.500"
                                fontWeight={500}
                              >
                                {moneyFormat.format(product.valor_de || 0)}{" "}
                                <Text as="span" color="gray.400">
                                  até{" "}
                                  {moneyFormat.format(product.valor_ate || 0)}
                                </Text>
                              </Text>
                            )}
                            <Text
                              fontSize="xl"
                              fontWeight={700}
                              color="primary"
                            >
                              {moneyFormat.format(
                                product?.em_promocao && product?.valor_Promocao
                                  ? product.valor_Promocao
                                  : product.valor || 0
                              )}
                            </Text>
                            {product?.em_promocao && product?.valor && (
                              <Text
                                fontSize="sm"
                                color="gray.400"
                                textDecoration="line-through"
                              >
                                {moneyFormat.format(product.valor)}
                              </Text>
                            )}
                          </Flex>
                          <Text
                            fontSize="sm"
                            color="gray.500"
                            fontWeight={500}
                          >
                            Toque para personalizar
                          </Text>
                        </Flex>
                      </Box>
                    </Flex>
                  ))}
              </Flex>
            </Box>
          )
      )}
    </Box>
  );
}

function mapState(state) {
  const { categories, products } = state;
  return { categories, products };
}

const actionCreators = {};

export default connect(mapState, actionCreators)(ProductsList);
