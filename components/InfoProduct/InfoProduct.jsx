import {
  Box,
  Button,
  Checkbox,
  Container,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  Icon,
  Input,
  Switch,
  Tag,
  Text,
  Textarea,
  List,
  ListItem,
  useToast,
} from "@chakra-ui/react";
import { isEmpty } from "lodash";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { getOpened } from "../../utils/getOpened";
import { moneyFormat } from "../../utils/moneyFormat";
import { connect } from "react-redux";
import { saboresActions } from "../../store/actions";
import { Loading } from "../Loading";
import {
  FiCheckSquare,
  FiSearch,
} from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { addCart } from "../../utils/addCart";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import Image from "next/image";
import FooterProduct from "../FooterProduct/FooterProduct";

function InfoProduct({ subdomain, data, productData, sabores, getAll }) {
  const toast = useToast();
  const [dt, setData] = useState({});
  const [productDetail, setProductDetail] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalUnity, setTotalUnity] = useState(0);
  const [count, setCount] = useState(1);
  const [disable, setDisable] = useState(true);
  const [opened, setOpened] = useState(false);
  const [length, setLength] = useState(undefined);
  const [lengthObject, setLengthObject] = useState({});
  const [flavors, setFlavors] = useState([]);
  const [flavorsFilters, setFlavorsFilters] = useState([]);
  const [flavorsSelected, setFlavorsSelected] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [gpAdicionais, setGpAdicionais] = useState([]);
  const [gpTamanhos, setGpTamanhos] = useState([]);
  const [observacaoItem, setObservacaoItem] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchFlavors, setSearchFlavors] = useState(false);
  const [searchTermFlavor, setSearchTermFlavor] = useState("");
  const router = useRouter();
  const ingredientItems = useMemo(() => {
    if (!dt?.detalhe) {
      return [];
    }

    return dt.detalhe
      .split(/,|\./)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }, [dt?.detalhe]);

  useEffect(() => {
    if (!isEmpty(productData)) {
      var dtFinal = productData[0];

      setOpened(getOpened(data));

      var gpArrayAdicionais = dtFinal.grupo_adicional;

      if (gpArrayAdicionais.length > 0) {
        dtFinal.grupo_adicional = dtFinal.grupo_adicional.map((item) => ({
          ...item,
          selected_index: [],
        }));

        setGpAdicionais(dtFinal.grupo_adicional);
      }

      setData(dtFinal);

      var gpArrayTamanhos = dtFinal.tamanhos;

      if (gpArrayTamanhos && gpArrayTamanhos.length > 0) {
        setGpTamanhos(gpArrayTamanhos);
      }

      setProductDetail(dtFinal);
      window.scrollTo(0, 0);
    }
  }, [productData]);

  const getTotal = useCallback(() => {
    let v =
      dt.em_promocao == true
        ? dt.valor_Promocao !== undefined
          ? dt.valor_Promocao
          : 0
        : dt.valor !== undefined
        ? dt.valor
        : 0;
    let storage = data;

    if (
      storage.regra_valor_montagem &&
      storage.regra_valor_montagem === "MAIOR"
    ) {
      if (gpTamanhos !== undefined) {
        if (lengthObject.valor > v) {
          v = lengthObject.valor;
        }

        if (flavorsSelected.length > 0) {
          if (flavorsSelected)
            flavorsSelected.forEach((element) => {
              if (element.valor > v) {
                v = element.valor;
              }
            });
        }
      }
    }

    if (
      storage.regra_valor_montagem &&
      storage.regra_valor_montagem === "MEDIA"
    ) {
      if (gpTamanhos !== undefined) {
        let sum = lengthObject.valor;

        if (flavorsSelected.length > 0) {
          flavorsSelected.forEach((element) => {
            sum = sum + element.valor;
          });
        }

        v = v + sum / (flavorsSelected.length + 1);
      }
    }

    if (productDetail.length > 0) {
      productDetail.forEach((element) => {
        var elementTwo = element[Object.keys(element)[0]];

        elementTwo.forEach((item) => {
          item.selected_index.forEach((row) => {
            v = v + row.valor;
          });
        });
      });
    }

    if (gpAdicionais.length > 0) {
      let adc = [];

      var tAdicional = 0;

      gpAdicionais.forEach((element) => {
        element.selected_index.forEach((item) => {
          tAdicional += item.valor;

          adc.push({
            ...item,
            quantidade: count,
          });
        });
      });

      v += tAdicional;
    }

    setTotalUnity(v);
    setTotal(v * count);
  }, [productDetail, count, lengthObject, flavorsSelected, gpAdicionais]);

  const handleLength = async (tam) => {
    setIsLoading(true);
    getAll(data.user_id, tam, dt.id_grupo);
  };

  const getDisable = useCallback(() => {
    let cont = 0;
    if (productDetail.length > 0) {
      if (gpAdicionais.length > 0) {
        gpAdicionais.forEach((element) => {
          if (element.selected_index.length < element.qtd_minimo) {
            cont = cont + 1;
          }
        });
      }
    }

    if (cont === 0) {
      if (gpTamanhos.length > 0 && length === undefined) {
        setDisable(true);
      } else {
        setDisable(false);
      }
    } else {
      setDisable(true);
    }
  }, [productDetail, dt, length]);

  useEffect(() => {
    getTotal();
    getDisable();
  }, [getTotal, productDetail, getDisable]);

  useEffect(() => {
    if (sabores.items) {
      let find = sabores.items.filter(
        (filter) => dt.descricao && dt.descricao.includes(filter.descricao)
      );

      if (find.length > 0) {
        let flavs = find;
        setFlavorsSelected(flavs);
      }

      setFlavors(sabores.items);
      setFlavorsFilters(sabores.items);

      setIsLoading(false);
    } else {
      setFlavors([]);
      setFlavorsFilters([]);
    }

    if (sabores.loading) {
      setIsLoading(sabores.loading);
    }
  }, [sabores]);

  const handleItemOrder = () => {
    Swal.fire({
      title: "Adicionar ao carrinho",
      text: "Deseja realmente adicionar este item ao carrinho?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: data?.primary_color || "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sim, adicionar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        let product = {
          id: dt.id_produto,
          descricao: dt.descricao,
          unidade: dt.unidade,
          tipo: dt.tipo,
          editado: dt.custom,
          quantidade: count,
          tag: dt.tag ? dt.tag : dt.tag,
          valor:
            dt.em_promocao == false || dt.em_promocao == undefined
              ? dt.valor !== undefined
                ? dt.valor
                : 0
              : dt.valor_Promocao !== undefined
              ? dt.valor_Promocao
              : 0,
          valor_total: totalUnity,
          observacao_item: observacaoItem,
          foto_destaque: dt.foto_destaque,
          id_grupo: dt.id_grupo,
        };

        if (gpAdicionais.length > 0) {
          let adc = [];

          var tAdicional = 0;

          gpAdicionais.forEach((element) => {
            element.selected_index.forEach((item) => {
              tAdicional = item.valor * count + tAdicional;

              adc.push({
                ...item,
                quantidade: count,
              });
            });
          });

          product.total_adicional = tAdicional;
          product.adicional = adc;
        }

        if (flavorsSelected.length > 0) {
          product.sabores = flavorsSelected;
        }

        if (lengthObject != undefined) {
          product.tamanho = lengthObject;
        }

        addCart(product, subdomain);
        router.push("/lista");
      }
    });
  };

  const filterPromotionTamanhoArrayMenor = (tamanho) => {
    let arrayValores = [];

    if (tamanho.valor_g_promocao != undefined) {
      arrayValores.push(tamanho.valor_g_promocao);
    } else {
      if (tamanho.valor_g != undefined) {
        arrayValores.push(tamanho.valor_g);
      }
    }

    if (tamanho.valor_m_promocao != undefined) {
      arrayValores.push(tamanho.valor_m_promocao);
    } else {
      if (tamanho.valor_m != undefined) {
        arrayValores.push(tamanho.valor_m);
      }
    }

    if (tamanho.valor_p_promocao != undefined) {
      arrayValores.push(tamanho.valor_p_promocao);
    } else {
      if (tamanho.valor_p != undefined) {
        arrayValores.push(tamanho.valor_p);
      }
    }

    return Math.min(...arrayValores);
  };

  const filterPromotionTamanhoArrayMaior = (tamanho) => {
    let arrayValores = [];

    if (tamanho.valor_g_promocao != undefined) {
      arrayValores.push(tamanho.valor_g_promocao);
    } else {
      if (tamanho.valor_g != undefined) {
        arrayValores.push(tamanho.valor_g);
      }
    }

    if (tamanho.valor_m_promocao != undefined) {
      arrayValores.push(tamanho.valor_m_promocao);
    } else {
      if (tamanho.valor_m != undefined) {
        arrayValores.push(tamanho.valor_m);
      }
    }

    if (tamanho.valor_p_promocao != undefined) {
      arrayValores.push(tamanho.valor_p_promocao);
    } else {
      if (tamanho.valor_p != undefined) {
        arrayValores.push(tamanho.valor_p);
      }
    }

    return Math.max(...arrayValores);
  };

  const handleFilterProducts = (e) => {
    const searchString = e.target.value.toLowerCase();
    setSearchTermFlavor(e.target.value);

    const filteredFlavors = flavors.filter((flavor) => {
      const flavorDescricao = flavor.descricao.toLowerCase();
      return flavorDescricao.includes(searchString);
    });

    setFlavorsFilters(filteredFlavors);
  };

  const handleSwitchChange = (itemIndex, addIndex) => {
    setGpAdicionais((prevState) => {
      const newState = [...prevState];
      const item = newState[itemIndex];
      const add = item.adicionais[addIndex];

      if (item.selected_index.includes(add)) {
        item.selected_index = item.selected_index.filter((i) => i !== add);
      } else {
        item.selected_index.push(add);
      }

      return newState;
    });
  };

  return (
    <Box bg="#F5F6FA" minH="100vh" py={["12px", "28px"]}>
      <Container
        maxW="container.md"
        px={[4, 6]}
        mt={["84px", "96px"]}
        mb={["140px", "160px"]}
        centerContent
      >
        <Box w="100%" mt={["12px", "20px"]}>
          <Box
            borderRadius="32px"
            bg="#FFFFFF"
            boxShadow="0px 32px 64px rgba(15, 23, 42, 0.14)"
            overflow="hidden"
          >
            <Box
              position="relative"
              bg="#F6F6F8"
              px={["16px", "36px"]}
              py={["32px", "48px"]}
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Box
                w="100%"
                maxW={["320px", "460px"]}
                display="flex"
                justifyContent="center"
              >
                {dt?.foto_destaque ? (
                  <Image
                    className="imgViewProduct"
                    src={dt?.foto_destaque}
                    width={460}
                    height={340}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                    alt={dt?.descricao}
                    loader={({ src }) => src}
                  />
                ) : (
                  <Box
                    w="100%"
                    h="100%"
                    minH={["220px", "320px"]}
                    bg="#E4E6ED"
                    borderRadius="28px"
                  />
                )}
              </Box>
            </Box>

            <Box px={["24px", "44px"]} py={["28px", "44px"]}>
              <Flex
                align="center"
                justify={["center", "flex-start"]}
                gap="12px"
                mb="20px"
              >
                {data?.logo_home && (
                  <Image
                    src={data?.logo_home}
                    width={40}
                    height={40}
                    alt={data?.nome || "Logo do estabelecimento"}
                    style={{ borderRadius: "50%" }}
                    loader={({ src }) => src}
                  />
                )}
                {data?.nome && (
                  <Text fontSize="sm" color="#7A7C85" fontWeight={600}>
                    {data?.nome}
                  </Text>
                )}
              </Flex>

              <Box textAlign={["center", "left"]}>
                <Text
                  fontSize={["26px", "34px"]}
                  fontWeight={700}
                  color="#1F1F1F"
                  letterSpacing="0.4px"
                >
                  {dt?.descricao}
                </Text>
                {dt.tag && (
                  <Tag
                    mt={4}
                    bg={data?.primary_color}
                    color="white"
                    borderRadius="full"
                    px={3}
                    py={1}
                    fontSize="xs"
                    fontWeight={600}
                    display="inline-block"
                  >
                    {dt.tag}
                  </Tag>
                )}
              </Box>

              <FooterProduct
                productData={productData}
                data={data}
                disable={disable}
                handleItemOrder={handleItemOrder}
                opened={opened}
                total={total}
                setTotal={setTotal}
                setCount={setCount}
                count={count}
                totalUnity={totalUnity}
              >
                <Box mt={["24px", "28px"]} textAlign="left">
                  <Text
                    fontSize={["16px", "18px"]}
                    fontWeight={700}
                    color="#1F1F1F"
                  >
                    Sobre
                  </Text>
                  <Text
                    mt="8px"
                    fontSize={["14px", "15px"]}
                    color="#555555"
                    lineHeight="1.6"
                  >
                    {dt?.detalhe}
                  </Text>
                </Box>

                {ingredientItems.length > 0 && (
                  <Box mt={["20px", "28px"]}>
                    <Flex align="center" gap="10px" mb="10px" color="#1F1F1F">
                      <Icon
                        as={FiCheckSquare}
                        color={data?.primary_color || "#FF8A00"}
                        fontSize="18px"
                      />
                      <Text fontSize="sm" fontWeight={700}>
                        Ingredientes
                      </Text>
                    </Flex>
                    <List
                      spacing={1}
                      pl={["18px", "24px"]}
                      styleType="disc"
                      color="#555555"
                      fontSize={["14px", "15px"]}
                    >
                      {ingredientItems.map((item, index) => (
                        <ListItem key={`${item}-${index}`}>{item}</ListItem>
                      ))}
                    </List>
                  </Box>
                )}

                <Box mt={["28px", "36px"]}>
                  <FormControl>
                    <FormLabel
                      color="#1F1F1F"
                      fontSize={["14px", "16px"]}
                      fontWeight={700}
                    >
                      Adicionar algum detalhe?
                    </FormLabel>
                    <Text mb="14px" fontSize="xs" color="#4B5563">
                      Converse diretamente com o estabelecimento caso queira
                      modificar algum item. Neste campo não são aceitas
                      modificações que podem gerar cobrança adicional.
                    </Text>
                    <Textarea
                      onChange={(e) => setObservacaoItem(e.target.value)}
                      value={observacaoItem}
                      placeholder="Escreva o detalhe aqui..."
                      size={["xs", "sm"]}
                      border="1px solid #E0E0E0"
                      borderRadius="28px"
                      padding="24px 24px"
                      resize="vertical"
                      bg="#FFFFFF"
                      _focusVisible={{
                        borderColor: data?.primary_color,
                        boxShadow: `0 0 0 1px ${data?.primary_color}`,
                      }}
                      maxLength={140}
                      overflow="hidden"
                    />
                    <FormHelperText
                      fontSize="sm"
                      color="#6B7280"
                      textAlign="right"
                    >
                      {observacaoItem.length}/140
                    </FormHelperText>
                  </FormControl>
                </Box>
              </FooterProduct>
            </Box>
          </Box>
        </Box>

        {gpTamanhos.length > 0 && (
            <Box
              borderRadius="22px"
              overflow="hidden"
              w="100%"
              mb={["30px", "50px"]}
            >
              <Flex
                bg="#DDD"
                flexWrap={["wrap", "initial"]}
                w="100%"
                p="25px"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box textAlign={["center", "initial"]} w={["100%", "60%"]}>
                  <Text
                    fontSize="16px"
                    fontWeight={600}
                    textTransform="uppercase"
                  >
                    Escolha o tamanho:
                  </Text>
                  <Text fontSize="14px" fontWeight={400}>
                    Escolha no mínimo 1 opção
                  </Text>
                </Box>

                <Flex
                  w={["40%", "40%"]}
                  justifyContent={["center", "initial"]}
                  w={["100%", "initial"]}
                  mt={["15px", ""]}
                >
                  <Box
                    bg={data?.primary_color}
                    borderRadius="5px"
                    padding="10px 18px"
                    fontSize={["14px", "16px"]}
                    fontWeight={600}
                    color="#fff"
                  >
                    {!isEmpty(lengthObject) ? 1 : 0} / 1
                  </Box>

                  <Box
                    ml="16px"
                    bg="#FFE8E8"
                    borderRadius="5px"
                    padding="12px 20px"
                    fontSize={["12px", "14px"]}
                    fontWeight={600}
                    color="#FF1D1D"
                  >
                    Obrigatório
                  </Box>
                </Flex>
              </Flex>

              {gpTamanhos.map((tam, index) => (
                <Flex
                  key={index}
                  w="100%"
                  border="1px solid #CECECE"
                  padding="16px 25px"
                  alignItems="center"
                  justifyContent="space-between"
                  borderRadius={
                    index + 1 == gpTamanhos.length && "0px 0px 22px 22px"
                  }
                >
                  <Box>
                    <Text fontSize="16px" fontWeight={600}>
                      {tam?.tamanho}
                    </Text>
                    <Text fontSize="14px" fontWeight={400} fontStyle="italic">
                      Até {tam?.qtd_sabor} sabores
                    </Text>
                  </Box>

                  <Box>
                    <Switch
                      isChecked={length == index}
                      onChange={() => {
                        if (tam.tamanho !== lengthObject.tamanho) {
                          setFlavorsSelected([]);
                          handleLength(tam?.tamanho);
                        }
                        setLength(index);
                        setLengthObject(tam);
                        setOpenModal(true);
                      }}
                      size={["md", "lg"]}
                      css={{
                        ".chakra-switch__track[data-checked]": {
                          "--switch-bg": data?.primary_color,
                        },
                      }}
                    />
                  </Box>
                </Flex>
              ))}

              <Drawer
                placement="bottom"
                onClose={() => setOpenModal(false)}
                isOpen={openModal}
              >
                <DrawerOverlay />
                <DrawerContent>
                  <DrawerHeader
                    position="relative"
                    borderBottomWidth="1px"
                    textAlign="center"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box display={searchFlavors ? "block" : "none"} w="80%">
                      <Input
                        name="name"
                        type="search"
                        value={searchTermFlavor}
                        float="left"
                        fontSize="sm"
                        onChange={(e) => handleFilterProducts(e)}
                        onKeyPress={(e) => handleFilterProducts(e)}
                        placeholder="Digite para filtrar por um sabor"
                      />
                    </Box>

                    {!searchFlavors && (
                      <Text color={data?.primary_color}>Sabores</Text>
                    )}

                    <Button
                      onClick={() => {
                        setFlavorsFilters(flavors);
                        setSearchTermFlavor("");
                        setSearchFlavors(!searchFlavors);
                      }}
                      size="sm"
                      variant="transparent"
                      bg={data?.primary_color}
                    >
                      {!searchFlavors ? (
                        <Icon as={FiSearch} color="white" fontSize="18px" />
                      ) : (
                        <Icon as={MdClose} color="white" fontSize="18px" />
                      )}
                    </Button>
                  </DrawerHeader>
                  <DrawerBody bg="rgb(243, 245, 247)">
                    {isLoading ? (
                      <Loading fullpage={false} maxHeight="250px" />
                    ) : (
                      <>
                        {length !== undefined && (
                          <Box className="saboresBox" pt="20px">
                            <Box>
                              <Box mb="10px">
                                <Box style={{ width: "100%" }}>
                                  <Text fontWeight={600} fontSize="14px">
                                    Escolha até {lengthObject.qtd_sabor} opç
                                    {lengthObject.qtd_sabor > 1 ? "ões" : "ão"}
                                  </Text>
                                </Box>
                              </Box>

                              <Box className="saboresList">
                                {flavorsFilters.map((sab, index) => (
                                  <Box
                                    borderBottom={
                                      flavorsFilters.length === index + 1
                                        ? ""
                                        : "1px solid #CECECE"
                                    }
                                  >
                                    <Flex
                                      justifyContent="space-between"
                                      alignItems="center"
                                      key={index}
                                      p="10px"
                                      pl={0}
                                      pr={0}
                                    >
                                      <Text fontSize="13px" fontWeight={600}>
                                        {sab?.descricao}
                                      </Text>
                                      <Flex alignItems="center" gap="20px">
                                        <Text as="strong" fontSize="14px">
                                          {moneyFormat.format(sab?.valor)}
                                        </Text>
                                        <Checkbox
                                          size="lg"
                                          color={
                                            data.primary_color != undefined
                                              ? data.primary_color
                                              : "#1e90ff"
                                          }
                                          isChecked={
                                            flavorsSelected.filter(
                                              (filter) =>
                                                filter.id_sabor == sab.id_sabor
                                            ).length > 0
                                              ? true
                                              : false
                                          }
                                          onChange={(e) => {
                                            let dt = flavorsSelected;
                                            if (lengthObject.qtd_sabor === 0) {
                                              if (
                                                flavorsSelected.find(
                                                  (filter) => filter === sab
                                                ) !== undefined
                                              ) {
                                                if (
                                                  sab.descricao !== dt.descricao
                                                ) {
                                                  let ind = dt.indexOf(sab);
                                                  dt.splice(ind, 1);
                                                }
                                              } else {
                                                dt.push(sab);
                                              }
                                            } else {
                                              if (
                                                dt.length <
                                                lengthObject.qtd_sabor
                                              ) {
                                                if (
                                                  flavorsSelected.find(
                                                    (filter) => filter === sab
                                                  ) !== undefined
                                                ) {
                                                  if (
                                                    sab.descricao !==
                                                    dt.descricao
                                                  ) {
                                                    let ind = dt.indexOf(sab);
                                                    dt.splice(ind, 1);
                                                  }
                                                } else {
                                                  dt.push(sab);
                                                }
                                              } else {
                                                if (
                                                  flavorsSelected.find(
                                                    (filter) => filter === sab
                                                  ) !== undefined
                                                ) {
                                                  if (
                                                    sab.descricao !==
                                                    dt.descricao
                                                  ) {
                                                    let ind = dt.indexOf(sab);
                                                    dt.splice(ind, 1);
                                                  }
                                                }
                                              }
                                            }

                                            setFlavorsSelected([...dt]);
                                          }}
                                        ></Checkbox>
                                      </Flex>
                                    </Flex>

                                    {flavorsSelected.filter(
                                      (filter) =>
                                        filter.id_sabor == sab.id_sabor
                                    ).length > 0 && (
                                      <Textarea
                                        mb={5}
                                        placeholder="Escreva a observação aqui..."
                                        size={["xs", "xs"]}
                                        border="1px solid #E0E0E0"
                                        borderRadius="36.5px"
                                        padding="11px 25px"
                                        value={
                                          flavorsSelected.find(
                                            (filter) =>
                                              filter.id_sabor == sab.id_sabor
                                          )?.observacao
                                        }
                                        onChange={(e) => {
                                          setFlavorsSelected((prevFlavors) => {
                                            return prevFlavors.map((flavor) => {
                                              if (
                                                flavor.id_sabor === sab.id_sabor
                                              ) {
                                                return {
                                                  ...flavor,
                                                  observacao: e.target.value,
                                                };
                                              }
                                              return flavor;
                                            });
                                          });
                                        }}
                                        resize="none"
                                        _focusVisible={{
                                          borderColor: data?.primary_color,
                                          boxShadow: `0 0 0 1px ${data?.primary_color}`,
                                        }}
                                        rows="1"
                                        maxLength={140}
                                        overflow="hidden"
                                      />
                                    )}
                                  </Box>
                                ))}
                              </Box>
                            </Box>
                          </Box>
                        )}
                      </>
                    )}
                  </DrawerBody>
                  <DrawerFooter>
                    <Button
                      variant="transparent"
                      color="white"
                      bg={data?.primary_color}
                      transition="0.3s"
                      _hover={{
                        opacity: 0.8,
                      }}
                      w="100%"
                      onClick={() => {
                        setOpenModal(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      Salvar
                    </Button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </Box>
          )}

          {flavorsSelected && flavorsSelected.length ? (
            <Box
              borderRadius="22px"
              overflow="hidden"
              w="100%"
              mb={["20px", "20px"]}
            >
              <Flex
                bg="#DDD"
                flexWrap={["wrap", "initial"]}
                w="100%"
                p="25px"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box textAlign={["center", "initial"]} w={["100%", "60%"]}>
                  <Text
                    fontSize="16px"
                    fontWeight={600}
                    textTransform="uppercase"
                  >
                    Sabores escolhidos
                  </Text>
                </Box>

                <Flex
                  w={["40%", "40%"]}
                  justifyContent={["center", "initial"]}
                  w={["100%", "initial"]}
                  mt={["15px", ""]}
                >
                  <Box
                    bg={data?.primary_color}
                    borderRadius="5px"
                    padding="10px 18px"
                    fontSize={["14px", "16px"]}
                    fontWeight={600}
                    color="#fff"
                  >
                    {flavorsSelected.length} / {lengthObject.qtd_sabor}
                  </Box>
                </Flex>
              </Flex>

              {flavorsSelected?.map((sab, index) => (
                <Box
                  key={index}
                  w="100%"
                  border="1px solid #CECECE"
                  padding="16px 25px"
                  borderRadius={
                    index + 1 == flavorsSelected.length && "0px 0px 22px 22px"
                  }
                >
                  <Flex alignItems="center" justifyContent="space-between">
                    <Box>
                      <Text fontSize="16px" fontWeight={600}>
                        1/{flavorsSelected.length} {sab?.descricao}
                      </Text>
                    </Box>

                    <Box>
                      <Switch
                        isChecked
                        onChange={() => {
                          if (
                            dt.descricao &&
                            !dt.descricao.includes(sab.descricao)
                          ) {
                            const newFlavorsSelected = flavorsSelected.filter(
                              (entry) => entry.id_sabor != sab.id_sabor
                            );
                            setFlavorsSelected(newFlavorsSelected);
                          }
                        }}
                        size={["md", "lg"]}
                        css={{
                          ".chakra-switch__track[data-checked]": {
                            "--switch-bg": data?.primary_color,
                          },
                        }}
                      />
                    </Box>
                  </Flex>

                  {sab?.observacao && (
                    <Text fontSize="xs" fontStyle="italic">
                      <Text as="strong">Observação: </Text>
                      {sab?.observacao}
                    </Text>
                  )}
                </Box>
              ))}
            </Box>
          ) : (
            ""
          )}

          {flavorsSelected && flavorsSelected.length ? (
            <Text
              fontSize={["18px", "23px"]}
              color={data?.primary_color}
              fontWeight={600}
              letterSpacing="0.5px"
              textAlign="right"
              mb={["20px", "20px"]}
            >
              {moneyFormat.format(total)}
            </Text>
          ) : null}

          {gpAdicionais &&
            gpAdicionais.map((item, itemIndex) => (
              <Box
                key={item.id}
                borderRadius="22px"
                overflow="hidden"
                w="100%"
                mb={["30px", "50px"]}
              >
                <Flex
                  bg="#DDD"
                  flexWrap={["wrap", "initial"]}
                  w="100%"
                  p="25px"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box textAlign={["center", "initial"]} w={["100%", "60%"]}>
                    <Text fontSize="16px" fontWeight={600}>
                      {item.descricao}
                    </Text>
                    {item.qtd_minimo >= 1 && (
                      <Text fontSize="14px" fontWeight={400}>
                        Escolha no mínimo 1 opção
                      </Text>
                    )}
                  </Box>

                  <Flex
                    justifyContent={["center", "initial"]}
                    w={["100%", "initial"]}
                    mt={["15px", ""]}
                  >
                    <Box
                      bg={data?.primary_color}
                      borderRadius="5px"
                      padding="10px 18px"
                      fontSize={["14px", "16px"]}
                      fontWeight={600}
                      color="#fff"
                    >
                      {item.selected_index.length} /{" "}
                      {item.qtd_maximo || item.adicionais.length}
                    </Box>

                    {item.qtd_minimo >= 1 && (
                      <Box
                        ml="16px"
                        bg="#FFE8E8"
                        borderRadius="5px"
                        padding="12px 20px"
                        fontSize={["12px", "14px"]}
                        fontWeight={600}
                        color="#FF1D1D"
                      >
                        Obrigatório
                      </Box>
                    )}
                  </Flex>
                </Flex>

                {item.adicionais.map((add, addIndex) => (
                  <Flex
                    key={add.id}
                    w="100%"
                    border="1px solid #CECECE"
                    padding="16px 25px"
                    alignItems="center"
                    justifyContent="space-between"
                    borderRadius={
                      addIndex + 1 === item.adicionais.length &&
                      "0px 0px 22px 22px"
                    }
                  >
                    <Box>
                      <Text fontSize="16px" fontWeight={600}>
                        {add.descricao}
                      </Text>
                      <Text fontSize="14px" fontWeight={400} fontStyle="italic">
                        {moneyFormat.format(add.valor)}
                      </Text>
                    </Box>
                    <Box>
                      <Switch
                        isChecked={item.selected_index.includes(add)}
                        onChange={(e) => {
                          if (
                            item.selected_index.length >= item.qtd_maximo &&
                            e.target.checked &&
                            item.qtd_maximo > 0
                          ) {
                            toast({
                              title: "Aviso",
                              description: `Selecione até ${item.qtd_maximo} opções`,
                              status: "warning",
                              duration: 2000,
                              isClosable: true,
                              position: "bottom-center",
                            });
                          } else {
                            handleSwitchChange(itemIndex, addIndex);
                          }
                        }}
                        size={["md", "lg"]}
                        css={{
                          ".chakra-switch__track[data-checked]": {
                            "--switch-bg": data?.primary_color,
                          },
                        }}
                      />
                    </Box>
                  </Flex>
                ))}
              </Box>
            ))}

        </Container>
    </Box>
  );
}

function mapState(state) {
  const { sabores } = state;
  return { sabores };
}

const actionCreators = {
  getAll: saboresActions.getAll,
};

export default connect(mapState, actionCreators)(InfoProduct);
