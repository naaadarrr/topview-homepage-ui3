"use client";

import { prefixedCsr } from "@/app/config";
import { Box, HStack, Image } from "@chakra-ui/react";

export default function BrandLogo() {
  return (
    <Box w="32px" h="32px">
      <HStack>
        <Image
          src="/tools/topview_logo_new.svg"
          alt="Topview AI logo"
        />
      </HStack>
    </Box>
  );
}
