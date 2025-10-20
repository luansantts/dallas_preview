import {
  Box,
  Button,
  Flex,
  Icon,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import {
  FaHistory,
  FaMapMarkerAlt,
  FaRegUser,
} from "react-icons/fa";
import { FiChevronRight, FiLogOut, FiSettings } from "react-icons/fi";
import { handleLogout } from "../../utils/auth";

const navItems = [
  {
    label: "Pedidos",
    description: "Acompanhe entregas e histórico",
    href: "/pedidos",
    icon: FaHistory,
  },
  {
    label: "Endereço",
    description: "Gerencie locais de entrega",
    href: "/endereco",
    icon: FaMapMarkerAlt,
  },
  {
    label: "Editar perfil",
    description: "Atualize suas informações",
    href: "/editar-perfil",
    icon: FiSettings,
  },
];

function ProfileContent({ data, user = {}, setIsLoggedState }) {
  const handleSignOut = () => {
    handleLogout();
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <Stack spacing={8}>
      <Box textAlign="center">
        <Flex
          w="72px"
          h="72px"
          borderRadius="24px"
          bg="neutral.50"
          border="2px solid"
          borderColor="neutral.100"
          mx="auto"
          align="center"
          justify="center"
          boxShadow="0px 12px 24px rgba(31, 30, 45, 0.12)"
        >
          <Icon as={FaRegUser} fontSize="28px" color="primary" />
        </Flex>
        <Text fontSize="xl" fontWeight={700} mt={4}>
          {user?.nome || "Olá!"}
        </Text>
        <Text fontSize="sm" color="gray.500">
          {user?.email || "Entre para acompanhar seus pedidos."}
        </Text>
      </Box>

      <Stack spacing={4}>
        {navItems.map((item) => (
          <Flex
            as={Link}
            key={item.label}
            href={item.href}
            align="center"
            justify="space-between"
            p={4}
            borderRadius="24px"
            border="1px solid"
            borderColor="neutral.100"
            bg="neutral.50"
            transition="all 0.2s ease"
            _hover={{
              borderColor: data?.primary_color || "primary",
              transform: "translateY(-2px)",
              boxShadow: "0px 18px 32px rgba(108, 78, 245, 0.2)",
            }}
          >
            <Flex align="center" gap={3}>
              <Flex
                w="40px"
                h="40px"
                borderRadius="full"
                bg="white"
                align="center"
                justify="center"
                border="1px solid"
                borderColor="neutral.100"
              >
                <Icon
                  as={item.icon}
                  fontSize="18px"
                  color={data?.primary_color || "primary"}
                />
              </Flex>
              <Box>
                <Text fontWeight={600}>{item.label}</Text>
                <Text fontSize="xs" color="gray.500">
                  {item.description}
                </Text>
              </Box>
            </Flex>
            <Icon as={FiChevronRight} color="gray.400" fontSize="18px" />
          </Flex>
        ))}
      </Stack>

      <Button
        onClick={handleSignOut}
        leftIcon={<FiLogOut />}
        variant="outline"
        borderRadius="full"
        colorScheme="red"
      >
        Sair da conta
      </Button>
    </Stack>
  );
}

export default ProfileContent;
