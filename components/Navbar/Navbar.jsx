import {
  Box,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsFillChatDotsFill } from "react-icons/bs";
import { FiMenu, FiSearch } from "react-icons/fi";
import { MdHome, MdPerson, MdShoppingBag } from "react-icons/md";
import { FooterStore } from "../FooterStore";

function Navbar({
  isHome = true,
  hasSearch = false,
  setRefreshSearch,
  data,
  subdomain,
}) {
  const sidebar = useDisclosure();

  return (
    <Box
      bg="rgba(255, 255, 255, 0.9)"
      w="100%"
      px={["16px", "40px"]}
      py={["10px", "16px"]}
      height={["64px", "84px"]}
      position="fixed"
      top={0}
      zIndex={20}
      boxShadow="0px 12px 30px rgba(31, 30, 45, 0.12)"
      backdropFilter="blur(14px)"
    >
      <Flex w="100%" align="center" justify="space-between" gap={3}>
        <Flex align="center" gap={3} minW={0}>

          <Flex display={{ base: "none", md: "flex" }} align="center">
            <SidebarContent isHome={isHome} orientation="row" />
          </Flex>
        </Flex>

        <Flex align="center" gap={{ base: 2, md: 4 }}>
          {hasSearch && (
            <InputGroup
              display={{ base: "none", md: "flex" }}
              bg="white"
              border="1px solid"
              borderColor="neutral.100"
              borderRadius="full"
              maxW="320px"
              boxShadow="0px 10px 24px rgba(31, 30, 45, 0.08)"
              px={2}
            >
              <InputLeftElement pointerEvents="none" ml="5px" mt="4px">
                <Icon as={FiSearch} color="primary" fontSize="20px" />
              </InputLeftElement>
              <Input
                type="search"
                onChange={(e) => {
                  localStorage.setItem("@menu-digital:term", e.target.value);
                  setRefreshSearch(true);
                }}
                color="gray.600"
                placeholder="Pesquisar produtos"
                h="46px"
                borderRadius="full"
                pl="44px"
                fontSize="sm"
                outline={0}
                boxShadow="none !important"
                border="none !important"
                _focusVisible={{
                  border: "none",
                  boxShadow: "none",
                }}
              />
            </InputGroup>
          )}

          {!isHome && (
            <Box order={{ base: -1, md: 0 }} mr={{ base: 1, md: 0 }}>
              <FooterStore data={data} subdomain={subdomain} />
            </Box>
          )}

          {hasSearch && (
            <Popover>
              <PopoverTrigger>
                <IconButton
                  display={{ base: "flex", md: "none" }}
                  variant="outline"
                  aria-label="Pesquisar"
                  icon={<FiSearch />}
                />
              </PopoverTrigger>
              <PopoverContent zIndex={99999} w="90vw">
                <PopoverArrow />
                <PopoverCloseButton mt="5px" />
                <PopoverHeader fontWeight={600}>Pesquisar</PopoverHeader>
                <PopoverBody>
                  <Input
                    placeholder="Pesquise por um produto"
                    color="gray.600"
                    fontSize="sm"
                    bg="white"
                    fontWeight={600}
                    onChange={(e) => {
                      localStorage.setItem(
                        "@menu-digital:term",
                        e.target.value
                      );
                      setRefreshSearch(true);
                    }}
                    _focusVisible={{
                      borderColor: "primary",
                      boxShadow: "0px 0px 0px 1px rgba(108, 78, 245, 0.4)",
                    }}
                  />
                </PopoverBody>
              </PopoverContent>
            </Popover>
          )}

          <IconButton
            display={{ base: "flex", md: "none" }}
            onClick={sidebar.onOpen}
            variant="ghost"
            colorScheme="primary"
            aria-label="Abrir menu"
            icon={<FiMenu />}
          />
        </Flex>
      </Flex>

      <Drawer
        isOpen={sidebar.isOpen}
        onClose={sidebar.onClose}
        placement="left"
      >
        <DrawerOverlay />
        <DrawerContent zIndex={9999999}>
          <SidebarContent
            w="full"
            borderRight="none"
            orientation="column"
          />
        </DrawerContent>
      </Drawer>
    </Box>
  );
}

function SidebarContent({ isHome, orientation = "column", ...props }) {
  const isHorizontal = orientation === "row";

  const itemStyles = {
    alignItems: "center",
    gap: 2,
    py: isHorizontal ? 0 : "15px",
    px: isHorizontal ? 0 : "15px",
    mb: isHorizontal ? 0 : ["5px", "5px", ""],
    borderBottom: isHorizontal
      ? "0px"
      : ["3px solid #f8f8f8", "3px solid #f8f8f8", "0px"],
    width: isHorizontal ? "auto" : "100%",
  };

  return (
    <Flex
      direction={isHorizontal ? "row" : "column"}
      align={isHorizontal ? "center" : "flex-start"}
      gap={isHorizontal ? 6 : 0}
      {...props}
    >
      <Flex as={Link} href={isHome ? "#" : "/"} {...itemStyles}>
        <Icon as={MdHome} fontSize="22px" mr={isHorizontal ? 1 : 2} fill="#000" />
        <Text fontSize="sm" fontWeight={600} color="#000">
          Início
        </Text>
      </Flex>

      {isHome ? (
        <Flex
          as={Link}
          href="https://api.whatsapp.com/send?phone=557399037670&text=Ol%C3%A1,%20gostaria%20de%20saber%20mais%20sobre%20o%20card%C3%A1pio%20Menu%20Dallas"
          target="_blank"
          {...itemStyles}
        >
          <Icon
            as={BsFillChatDotsFill}
            fontSize="22px"
            mr={isHorizontal ? 1 : 2}
            fill="#0BA360"
          />
          <Text fontSize="sm" fontWeight={600} color="#0BA360">
            Contato
          </Text>
        </Flex>
      ) : (
        <>
          <Flex as={Link} href="/lista" {...itemStyles}>
            <Icon
              as={MdShoppingBag}
              fontSize="22px"
              mr={isHorizontal ? 1 : 2}
              fill="#000"
            />
            <Text fontSize="sm" fontWeight={600} color="#000">
              Produtos
            </Text>
          </Flex>

          <Flex as={Link} href="/perfil" {...itemStyles}>
            <Icon
              as={MdPerson}
              fontSize="22px"
              mr={isHorizontal ? 1 : 2}
              fill="#000"
            />
            <Text fontSize="sm" fontWeight={600} color="#000">
              Perfil
            </Text>
          </Flex>
        </>
      )}
    </Flex>
  );
}

export default Navbar;
