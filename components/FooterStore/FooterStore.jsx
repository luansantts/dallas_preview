import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  IconButton,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Image from "next/image";
import { useRouter } from "next/router";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { moneyFormat } from "../../utils/moneyFormat";
import { getOpened } from "../../utils/getOpened";
import Swal from "sweetalert2";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { MdClose } from "react-icons/md";

function FooterStore({ data, subdomain }) {
  const [bag, setBag] = useState([]);
  const [total, setTotal] = useState(0);
  const [opened, setOpened] = useState(false);
  const [indexToRemove, setIndexToRemove] = useState(null);
  const router = useRouter();

  const {
    isOpen: isCartOpen,
    onOpen: openCart,
    onClose: closeCart,
  } = useDisclosure();

  const {
    isOpen: isConfirmOpen,
    onOpen: openConfirm,
    onClose: closeConfirm,
  } = useDisclosure();

  const cancelRef = useRef();

  const recalcTotal = useCallback((items) => {
    if (!items || !items.length) {
      setTotal(0);
      return;
    }
    const sum = items.reduce(
      (acc, item) => acc + (item.valor_total || 0) * (item.quantidade || 1),
      0
    );
    setTotal(sum);
  }, []);

  const loadBag = useCallback(() => {
    if (typeof window === "undefined") return;

    const storage = localStorage.getItem(
      "@menu-digital:" + subdomain + ":bag"
    );

    if (storage) {
      const parsed = JSON.parse(storage);
      setBag(parsed);
      recalcTotal(parsed);
    } else {
      setBag([]);
      setTotal(0);
    }
  }, [recalcTotal, subdomain]);

  useEffect(() => {
    loadBag();
  }, [loadBag]);

  useEffect(() => {
    setOpened(getOpened(data));
  }, [data]);

  const persistBag = useCallback(
    (items) => {
      setBag(items);
      recalcTotal(items);

      if (typeof window === "undefined") return;
      if (!items || !items.length) {
        localStorage.removeItem("@menu-digital:" + subdomain + ":bag");
      } else {
        localStorage.setItem(
          "@menu-digital:" + subdomain + ":bag",
          JSON.stringify(items)
        );
      }
    },
    [recalcTotal, subdomain]
  );

  const handleQuantityChange = useCallback(
    (index, delta) => {
      const current = bag[index];
      if (!current) return;

      const newQuantity = (current.quantidade || 1) + delta;

      if (newQuantity <= 0) {
        setIndexToRemove(index);
        openConfirm();
        return;
      }

      const updated = bag.map((item, idx) =>
        idx === index ? { ...item, quantidade: newQuantity } : item
      );
      persistBag(updated);
    },
    [bag, openConfirm, persistBag]
  );

  const handleCheckout = () => {
    closeCart();
    router.push("/meu-pedido");
  };

  const handleClick = () => {
    if (!opened) {
      return Swal.fire({
        title: "Loja fechada",
        text: "Desculpe, a loja não está aberta no momento. Tente novamente mais tarde.",
        icon: "warning",
        confirmButtonColor: data?.primary_color || "#3085d6",
        confirmButtonText: "OK",
      });
    }

    if (bag && bag.length > 0) {
      loadBag();
      openCart();
      return true;
    }

    return router.push("/lista");
  };

  const hasItems = bag && bag.length > 0;

  const handleRemoveRequest = (index) => {
    setIndexToRemove(index);
    openConfirm();
  };

  const handleConfirmRemove = () => {
    if (indexToRemove === null) return;
    const updated = bag.filter((_, i) => i !== indexToRemove);
    persistBag(updated);
    setIndexToRemove(null);
    closeConfirm();
    if (!updated.length) {
      closeCart();
    }
  };

  const handleCancelRemove = () => {
    setIndexToRemove(null);
    closeConfirm();
  };

  return (
    <>
      <IconButton
        onClick={handleClick}
        cursor={hasItems ? "pointer" : "default"}
        aria-label="Ver sacola"
        icon={
          <Box position="relative">
            <Image
              src="/img/shopIcon.png?cache=12"
              width={20}
              height={20}
              objectFit="contain"
              alt="Sacola"
            />
            {hasItems && (
              <Box
                position="absolute"
                top="-6px"
                right="-6px"
                borderRadius="full"
                bg="white"
                color={data?.primary_color || "primary"}
                minW="18px"
                h="18px"
                fontSize="10px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontWeight={700}
                boxShadow="0px 4px 12px rgba(31, 30, 45, 0.25)"
              >
                {bag.length}
              </Box>
            )}
          </Box>
        }
        borderRadius="full"
        bg="rgba(255,255,255,0.9)"
        boxShadow="0px 16px 30px rgba(24, 23, 43, 0.22)"
        _hover={{
          transform: hasItems ? "translateY(-2px)" : "none",
          bg: "rgba(255,255,255,1)",
        }}
        minW="44px"
        h="44px"
      />

      <Drawer
        isOpen={isCartOpen}
        placement="right"
        onClose={closeCart}
        size={{ base: "full", md: "md" }}
      >
        <DrawerOverlay bg="rgba(15, 15, 30, 0.5)" />
        <DrawerContent
          maxW={{ base: "100%", md: "420px" }}
          ml="auto"
          borderTopLeftRadius={{ base: "24px", md: "0" }}
        >
          <DrawerHeader
            borderBottomWidth="1px"
            px={6}
            py={5}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Text fontSize="lg" fontWeight={700}>
              Sacola
            </Text>
            <IconButton
              aria-label="Fechar sacola"
              size="sm"
              variant="ghost"
              icon={<MdClose size={20} />}
              onClick={closeCart}
            />
          </DrawerHeader>

          <DrawerBody px={6} py={4}>
            {bag && bag.length ? (
              <Flex direction="column" gap={4}>
                {bag.map((item, index) => (
                  <Box
                    key={index}
                    border="1px solid"
                    borderColor="neutral.100"
                    borderRadius="2xl"
                    p={4}
                    boxShadow="0px 14px 32px rgba(31, 30, 45, 0.08)"
                  >
                    <Flex justify="space-between" align="flex-start" gap={3}>
                      <Flex gap={3} align="center">
                        <Box
                          position="relative"
                          w="64px"
                          h="64px"
                          borderRadius="lg"
                          overflow="hidden"
                          bg="neutral.50"
                        >
                          <Image
                            src={
                              item.foto_destaque ||
                              "https://imgmenudallas.s3.sa-east-1.amazonaws.com/noimage.png"
                            }
                            width={64}
                            height={64}
                            alt={item.descricao}
                            style={{
                              objectFit: "cover",
                              width: "100%",
                              height: "100%",
                            }}
                          />
                        </Box>
                        <Box>
                          <Text fontWeight={600} fontSize="sm" noOfLines={2}>
                            {item.descricao}
                          </Text>
                          {item.tamanho && (
                            <Text fontSize="xs" color="gray.500" mt={1}>
                              {item.tamanho?.tamanho}
                            </Text>
                          )}
                          {item.observacao_item && (
                            <Text
                              fontSize="xs"
                              color="gray.500"
                              mt={1}
                              noOfLines={2}
                            >
                              {item.observacao_item}
                            </Text>
                          )}
                        </Box>
                      </Flex>
                      <IconButton
                        aria-label="Remover item"
                        size="sm"
                        variant="ghost"
                        color="gray.500"
                        icon={<FiTrash2 />}
                        onClick={() => handleRemoveRequest(index)}
                      />
                    </Flex>

                    <Flex mt={4} align="center" justify="space-between">
                      <Flex
                        align="center"
                        gap={3}
                        border="1px solid"
                        borderColor="neutral.100"
                        borderRadius="full"
                        px={3}
                        py={1}
                      >
                        <IconButton
                          aria-label="Diminuir"
                          size="sm"
                          icon={<FiMinus />}
                          variant="ghost"
                          onClick={() => handleQuantityChange(index, -1)}
                        />
                        <Text fontWeight={600}>{item.quantidade}</Text>
                        <IconButton
                          aria-label="Aumentar"
                          size="sm"
                          icon={<FiPlus />}
                          variant="ghost"
                          onClick={() => handleQuantityChange(index, 1)}
                        />
                      </Flex>
                      <Text fontWeight={700}>
                        {moneyFormat.format(
                          (item.valor_total || 0) * (item.quantidade || 1)
                        )}
                      </Text>
                    </Flex>
                  </Box>
                ))}
              </Flex>
            ) : (
              <Flex h="100%" align="center" justify="center">
                <Text fontSize="sm" color="gray.500">
                  Sua sacola está vazia.
                </Text>
              </Flex>
            )}
          </DrawerBody>

          {bag && bag.length > 0 && (
            <DrawerFooter
              borderTopWidth="1px"
              px={6}
              py={6}
              flexDirection="column"
              gap={4}
            >
              <Box
                w="100%"
                bg="neutral.50"
                borderRadius="2xl"
                border="1px solid"
                borderColor="neutral.100"
                p={4}
              >
                <Flex justify="space-between" fontSize="sm" color="gray.600">
                  <Text>Subtotal</Text>
                  <Text>{moneyFormat.format(total)}</Text>
                </Flex>
                <Divider my={3} />
                <Flex justify="space-between" fontWeight={700} fontSize="lg">
                  <Text>Total</Text>
                  <Text>{moneyFormat.format(total)}</Text>
                </Flex>
              </Box>

              <Button
                variant="btnDallas"
                w="100%"
                color="white"
                onClick={handleCheckout}
              >
                Finalizar Pedido
              </Button>
              <Button
                variant="ghost"
                w="100%"
                color="gray.600"
                onClick={() => {
                  closeCart();
                  router.push("/lista");
                }}
              >
                Adicionar mais itens
              </Button>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>

      <AlertDialog
        isOpen={isConfirmOpen}
        leastDestructiveRef={cancelRef}
        onClose={handleCancelRemove}
        motionPreset="scale"
      >
        <AlertDialogOverlay>
          <AlertDialogContent borderRadius="24px">
            <AlertDialogHeader fontSize="lg" fontWeight="700">
              Remover item
            </AlertDialogHeader>

            <AlertDialogBody color="gray.600">
              Deseja remover este item da sacola?
            </AlertDialogBody>

            <AlertDialogFooter gap={2}>
              <Button ref={cancelRef} onClick={handleCancelRemove}>
                Cancelar
              </Button>
              <Button
                colorScheme="red"
                fontWeight={600}
                onClick={handleConfirmRemove}
              >
                Remover
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
}

export default FooterStore;
