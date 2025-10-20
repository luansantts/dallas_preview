import {
  Avatar,
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  SimpleGrid,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";
import { MdInfo, MdMessage, MdShare } from "react-icons/md";
import { StatusStore } from "../StatusStore";
import { getOpened } from "../../utils/getOpened";
import { moneyFormat } from "../../utils/moneyFormat";
import Stars from "./Stars";
import { InlineShareButtons } from "sharethis-reactjs";

const iconButtonStyles = {
  variant: "outline",
  borderRadius: "full",
  borderWidth: "1.5px",
  minW: "40px",
  h: "40px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s ease",
};

function InfoStoreHome({ data = {}, type = 1, subdomain }) {
  const isStorePage = type !== 1;
  const shareUrl = subdomain
    ? `https://${subdomain}.${process.env.NEXT_PUBLIC_BASE_URL_DOMAIN}`
    : `https://${process.env.NEXT_PUBLIC_BASE_URL_DOMAIN}`;

  const whatsappHref =
    data?.numero_whats &&
    `https://wa.me/55${data.numero_whats
      .replace(/\s/g, "")
      .replace("(", "")
      .replace(")", "")
      .replace("-", "")}`;

  const phoneHref =
    data?.telefone &&
    `tel:${data.telefone
      .replace(/\s/g, "")
      .replace("(", "")
      .replace(")", "")
      .replace("-", "")}`;

  const mapsHref = `https://www.google.com/maps/place/${encodeURIComponent(
    `${data?.endereco || ""}, ${data?.numero || ""} - ${data?.bairro || ""}, ${
      data?.cidade || ""
    }/${data?.estado || ""}`
  )}`;

  return (
    <Box
      position="relative"
      zIndex={2}
      mt={["-140px", "-200px"]}
      px={["16px", "32px"]}
    >
      <Box
        maxW="1080px"
        mx="auto"
        bg="white"
        borderRadius={["32px", "36px"]}
        border="1px solid"
        borderColor="neutral.100"
        boxShadow="0px 24px 50px rgba(31, 30, 45, 0.14)"
        px={["18px", "44px"]}
        py={["32px", "44px"]}
      >
        <Stack
          direction={{ base: "column", md: "row" }}
          spacing={{ base: 5, md: 10 }}
          align={{ base: "flex-start", md: "center" }}
        >
          <Avatar
            size="xl"
            name={data?.nome}
            src={
              data?.logo_home ??
              "https://imgmenudallas.s3.sa-east-1.amazonaws.com/noimage.png"
            }
            border="4px solid white"
            boxShadow="0px 12px 40px rgba(108, 78, 245, 0.25)"
            bg="white"
          />

          <Stack spacing={4} flex="1">
            <Stack spacing={2}>
              <Flex
                direction={{ base: "column", md: "row" }}
                align={{ base: "flex-start", md: "center" }}
                gap={{ base: 3, md: 4 }}
              >
                <Text
                  as="h1"
                  fontSize={{ base: "2xl", md: "3xl" }}
                  fontWeight={700}
                  lineHeight="short"
                >
                  {data?.nome}
                </Text>
                <HStack spacing={3}>
                  <StatusStore status={getOpened(data)} />
                  <HStack spacing={1}>
                    <Stars data={data} subdomain={subdomain} />
                  </HStack>
                </HStack>
              </Flex>
              {data?.frase_home && (
                <Text
                  fontSize="sm"
                  color="gray.600"
                  maxW="3xl"
                  lineHeight="1.6"
                >
                  {data.frase_home}
                </Text>
              )}
            </Stack>

            <Wrap spacing={3} justify={{ base: "center", md: "flex-start" }}>
              {whatsappHref && (
                <WrapItem>
                  <IconButton
                    {...iconButtonStyles}
                    aria-label="Falar no WhatsApp"
                    borderColor="primary"
                    color="primary"
                    icon={<FaWhatsapp size={18} />}
                    as="a"
                    href={whatsappHref}
                    target="_blank"
                    _hover={{ bg: "primary", color: "white" }}
                  />
                </WrapItem>
              )}

              {phoneHref && (
                <WrapItem>
                  <IconButton
                    {...iconButtonStyles}
                    aria-label="Ligação"
                    borderColor="primary"
                    color="primary"
                    icon={<FaPhone size={16} />}
                    as="a"
                    href={phoneHref}
                    _hover={{ bg: "primary", color: "white" }}
                  />
                </WrapItem>
              )}

              <WrapItem>
                <IconButton
                  {...iconButtonStyles}
                  aria-label="Ver rotas"
                  borderColor="primary"
                  color="primary"
                  icon={<FaMapMarkerAlt size={18} />}
                  as="a"
                  href={mapsHref}
                  target="_blank"
                  _hover={{ bg: "primary", color: "white" }}
                />
              </WrapItem>

              {data?.instagram && (
                <WrapItem>
                  <IconButton
                    {...iconButtonStyles}
                    aria-label="Instagram"
                    borderColor="primary"
                    color="primary"
                    icon={<FaInstagram size={18} />}
                    as="a"
                    href={data.instagram}
                    target="_blank"
                    _hover={{ bg: "primary", color: "white" }}
                  />
                </WrapItem>
              )}

              {data?.facebook && (
                <WrapItem>
                  <IconButton
                    {...iconButtonStyles}
                    aria-label="Facebook"
                    borderColor="primary"
                    color="primary"
                    icon={<FaFacebook size={18} />}
                    as="a"
                    href={data.facebook}
                    target="_blank"
                    _hover={{ bg: "primary", color: "white" }}
                  />
                </WrapItem>
              )}

              <WrapItem>
                <Menu isLazy>
                  <MenuButton
                    as={IconButton}
                    {...iconButtonStyles}
                    borderColor="primary"
                    color="primary"
                    aria-label="Compartilhar"
                    icon={<MdShare size={20} />}
                    _hover={{ bg: "primary", color: "white" }}
                  />
                  <MenuList p={4}>
                    <InlineShareButtons
                      config={{
                        alignment: "center",
                        color: "social",
                        enabled: true,
                        networks: [
                          "whatsapp",
                          "linkedin",
                          "messenger",
                          "facebook",
                          "twitter",
                        ],
                        padding: 8,
                        radius: 8,
                        show_total: false,
                        size: 40,
                        url: shareUrl,
                      }}
                    />
                  </MenuList>
                </Menu>
              </WrapItem>

              {isStorePage && (
                <>
                  <WrapItem>
                    <IconButton
                      {...iconButtonStyles}
                      borderColor="primary"
                      color="primary"
                      aria-label="Sobre a loja"
                      icon={<MdInfo size={20} />}
                      as={Link}
                      href="/sobre"
                    />
                  </WrapItem>
                  <WrapItem>
                    <IconButton
                      {...iconButtonStyles}
                      borderColor="primary"
                      color="primary"
                      aria-label="Avaliações"
                      icon={<MdMessage size={20} />}
                      as={Link}
                      href="/avaliacoes"
                    />
                  </WrapItem>
                </>
              )}
            </Wrap>
          </Stack>
        </Stack>

        <SimpleGrid
          columns={{ base: 1, md: 3 }}
          spacing={{ base: 5, md: 6 }}
          mt={{ base: 8, md: 10 }}
          w="100%"
        >
          <Box
            p={{ base: 5, md: 6 }}
            borderRadius="2xl"
            bg="neutral.50"
            border="1px solid"
            borderColor="neutral.100"
            textAlign="left"
          >
            <Text fontSize="xs" textTransform="uppercase" color="gray.500" mb={1}>
              Pedido mínimo
            </Text>
            <Text fontWeight={700} fontSize="lg">
              {moneyFormat.format(data?.valor_minimo || 0)}
            </Text>
            {data?.frase_tempo_buscar && (
              <Text fontSize="sm" color="gray.600" mt={2}>
                {data.frase_tempo_buscar}
              </Text>
            )}
          </Box>

          <Box
            p={{ base: 5, md: 6 }}
            borderRadius="2xl"
            bg="neutral.50"
            border="1px solid"
            borderColor="neutral.100"
            textAlign="left"
          >
            <Text fontSize="xs" textTransform="uppercase" color="gray.500" mb={1}>
              Entrega
            </Text>
            <Text fontWeight={700} fontSize="lg">
              {data?.frase_tempo_delivery || "Consulte disponibilidade"}
            </Text>
            <Text fontSize="sm" color="gray.600" mt={3}>
              Atendimento de {data?.hora_abre} às {data?.hora_fecha}
            </Text>
          </Box>

          <Box
            p={{ base: 5, md: 6 }}
            borderRadius="2xl"
            bg="neutral.50"
            border="1px solid"
            borderColor="neutral.100"
            textAlign="left"
          >
            <Text fontSize="xs" textTransform="uppercase" color="gray.500" mb={1}>
              Endereço
            </Text>
            <Text fontWeight={700} fontSize="lg">
              {data?.endereco}, {data?.numero}
            </Text>
            <Text fontSize="sm" color="gray.600" mt={2}>
              {data?.bairro} - {data?.cidade}/{data?.estado}
            </Text>
          </Box>
        </SimpleGrid>

        {!isStorePage && (
          <Flex justify="center" mt={10}>
            <Link href="/lista">
              <Button variant="btnDallas" px={10} py={6} color="white" borderRadius="full">
                Ver cardápio completo
              </Button>
            </Link>
          </Flex>
        )}
      </Box>
    </Box>
  );
}

export default InfoStoreHome;
