import { Box } from "@chakra-ui/react";
import React from "react";

function HeaderHomeStore({ data }) {
  const coverImage = data?.imagem_capa
    ? `url("${data?.imagem_capa}")`
    : "linear-gradient(135deg, rgba(108, 78, 245, 0.75) 0%, rgba(76, 47, 209, 0.9) 100%)";

  return (
    <Box
      position="relative"
      w="100%"
      minH={["220px", "360px"]}
      borderBottomLeftRadius={{ base: "28px", md: "48px" }}
      borderBottomRightRadius={{ base: "28px", md: "48px" }}
      overflow="hidden"
    >
      <Box
        position="absolute"
        inset={0}
        bgImage={coverImage}
        bgSize="cover"
        bgPos="center"
        transform="scale(1.05)"
        filter="brightness(0.85)"
        borderBottomLeftRadius={{ base: "28px", md: "48px" }}
        borderBottomRightRadius={{ base: "28px", md: "48px" }}
      />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-b, rgba(20,15,45,0.35) 0%, rgba(20,15,45,0.7) 100%)"
        borderBottomLeftRadius={{ base: "28px", md: "48px" }}
        borderBottomRightRadius={{ base: "28px", md: "48px" }}
      />
    </Box>
  );
}

export default HeaderHomeStore;
