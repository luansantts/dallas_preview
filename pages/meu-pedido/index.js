import React, { useEffect, useState } from "react";

import Head from "next/head";
import { OrderContext } from "../../components/OrderContext";
import url from "url";
import Navbar from "../../components/Navbar/Navbar";
import { Box, Container, Text } from "@chakra-ui/react";

function meuPedido({ data, subdomain }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, [data, subdomain]);

  return (
    <>
      <Head>
        <title>Meu Pedido</title>
        <link rel="shortcut icon" href={data?.logo_home} />
        <meta property="og:title" content={data?.nome} />
        <meta
          property="og:description"
          content={data?.frase_home || data?.nome}
        />
        <meta property="og:image" content={data?.logo_home} />
        <meta name="description" content={data?.frase_home || data?.nome} />
        <meta name="twitter:title" content={data?.nome} />
        <meta
          name="twitter:description"
          content={data?.frase_home || data?.nome}
        />
        <meta name="twitter:image" content={data?.logo_home} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="theme-color" content={data && data.primary_color ? data.primary_color : '#1e90ff'} />
      </Head>

      {!loading && (
        <>
          <Navbar isHome={false} data={data} subdomain={subdomain} />

          <Box bg="neutral.50" minH="100vh" pt={['90px','110px']} pb="60px">
            <Container maxW="lg" px={[4,6]}>
              <Box
                bg="white"
                borderRadius="32px"
                border="1px solid rgba(108, 78, 245, 0.08)"
                boxShadow="0px 24px 60px rgba(24, 23, 43, 0.12)"
                p={{ base: 5, md: 8 }}
              >
                <Text fontSize="2xl" fontWeight={700} mb={6}>
                  Meu pedido
                </Text>
                <OrderContext data={data} subdomain={subdomain} />
              </Box>
            </Container>
          </Box>
        </>
      )}
    </>
  );
}

export async function getServerSideProps(context) {
  const host =
    context.req.headers["x-forwarded-host"] || context.req.headers.host;
  const subdomain = url.parse(`https://${host}`).hostname.split(".")[0];

  if (subdomain != process.env.NEXT_PUBLIC_BASE_URL_NAME_BASE_DOMAIN) {
    try {
      const username = "testserver";
      const password = "testserver";

      const headers = new Headers({
        Authorization: `Basic ${btoa(username + ":" + password)}`,
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}home/${subdomain}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      const data = await response.json();

      return {
        props: {
          data: data[0],
          subdomain,
        },
      };
    } catch (error) {
      return {
        props: {
          data: {},
          subdomain: "",
        },
      };
    }
  } else {
    return {
      redirect: {
        destination: process.env.NEXT_PUBLIC_BASE_URL,
        permanent: false,
      },
    };
  }
}

export default meuPedido;
