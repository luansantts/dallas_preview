import { Box, Button, Flex, IconButton, Text, useToast } from "@chakra-ui/react";
import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { moneyFormat } from "../../utils/moneyFormat";

function FooterProduct({
  data,
  opened,
  total,
  setCount,
  setTotal,
  count,
  totalUnity,
  handleItemOrder,
  disable,
  children,
}) {
  const toast = useToast();
  const isClosed = !opened;

  return (
    <Box mt={["20px", "28px"]}>
      {isClosed && (
        <Box
          borderRadius="24px"
          bg="#FFF4F4"
          border="1px solid rgba(255, 29, 29, 0.2)"
          py="20px"
          px={["20px", "24px"]}
          textAlign="center"
          mb={["18px", "22px"]}
        >
          <Text fontSize="16px" fontWeight={700}>
            Fechado no momento!
          </Text>
          <Text fontSize="14px" color="#6B6B6B" mt="6px">
            No momento, não estamos aceitando novos pedidos.
          </Text>
        </Box>
      )}

      <Flex
        align={["flex-start", "center"]}
        justify="space-between"
        flexDirection={["column", "row"]}
        gap={["16px", "24px"]}
        mb={["24px", "28px"]}
      >
        <Box textAlign={["center", "left"]} flex="1">
          <Text fontSize={["30px", "36px"]} fontWeight={700} color="#1F1F1F">
            {moneyFormat.format(total)}
          </Text>
        </Box>

        <Flex
          align="center"
          gap="12px"
          bg="white"
          borderRadius="40px"
          border="1px solid rgba(15, 23, 42, 0.08)"
          boxShadow="0px 16px 32px rgba(15, 23, 42, 0.08)"
          px="12px"
          py="10px"
        >
          <IconButton
            onClick={() => {
              if (count > 1) {
                setCount(count - 1);
                setTotal(totalUnity * (count - 1));
              }
            }}
            aria-label="Diminuir quantidade"
            icon={<FiChevronLeft />}
            borderRadius="full"
            variant="ghost"
            bg="white"
            border="1px solid rgba(15, 23, 42, 0.12)"
            color={data?.primary_color || "#FF8A00"}
            boxShadow="0px 10px 22px rgba(15, 23, 42, 0.08)"
            _hover={{ bg: "#F8F8FB" }}
            _active={{ bg: "#F1F1F5" }}
            w="44px"
            h="44px"
            fontSize="20px"
          />

          <Text fontSize={["18px", "22px"]} fontWeight={700} color="#1F1F1F">
            {count}
          </Text>

          <IconButton
            onClick={() => {
              setCount(count + 1);
              setTotal(totalUnity * (count + 1));
            }}
            aria-label="Aumentar quantidade"
            icon={<FiChevronRight />}
            borderRadius="full"
            variant="ghost"
            bg="white"
            border="1px solid rgba(15, 23, 42, 0.12)"
            color={data?.primary_color || "#FF8A00"}
            boxShadow="0px 10px 22px rgba(15, 23, 42, 0.08)"
            _hover={{ bg: "#F8F8FB" }}
            _active={{ bg: "#F1F1F5" }}
            w="44px"
            h="44px"
            fontSize="20px"
          />
        </Flex>
      </Flex>

      {children}

      <Button
        mt={["28px", "36px"]}
        w="100%"
        borderRadius="full"
        fontWeight={700}
        fontSize={["16px", "18px"]}
        textTransform="none"
        py={["18px", "20px"]}
        bg={
          disable || isClosed
            ? "#D1D5DB"
            : data?.primary_color || "#FF8A00"
        }
        bgGradient={
          disable || isClosed
            ? undefined
            : data?.primary_color
            ? undefined
            : "linear-gradient(135deg, #FFC542 0%, #FF8A00 100%)"
        }
        color="white"
        transition="0.3s"
        opacity={disable || isClosed ? 0.6 : 1}
        boxShadow={
          disable || isClosed
            ? "none"
            : "0px 22px 45px rgba(255, 138, 0, 0.35)"
        }
        _hover={{
          opacity: disable || isClosed ? 0.6 : 0.85,
        }}
        onClick={() => {
          if (disable || isClosed) {
            toast({
              title: isClosed ? "Indisponível" : "Alerta",
              description: isClosed
                ? "No momento, não estamos aceitando novos pedidos."
                : "Preencha todos os campos obrigatórios",
              status: isClosed ? "info" : "warning",
              duration: 2000,
              isClosable: true,
              position: "top-center",
            });
          } else {
            handleItemOrder();
          }
        }}
      >
        {isClosed ? "Indisponível" : "Adicionar à Sacola"}
      </Button>
    </Box>
  );
}

export default FooterProduct;
