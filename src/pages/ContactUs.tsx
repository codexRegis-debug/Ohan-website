/* Contact Page */

import { chakra } from '@chakra-ui/react'
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
  Badge,
} from '@chakra-ui/react';
import {
  Sparkles,
  Target,
  Heart,
  Compass,
  ArrowRight,
  Menu,
  Lightbulb,
  ShieldCheck,
  Globe,
  type LucideIcon,
} from 'lucide-react'
import { FC } from 'react'

const Logo = () => {
  return (
    <HStack cursor='pointer'>
      <Flex
        w='36px'
        h='36px'
        bg='#111'
        align='center'
        justify='center'
        color='white'
      >
        <Sparkles size={18}/>
      </Flex>
      <Text fontSize='26px' fontWeight='800' letterSpacing='-0.5px'>
        Ohan
      </Text>
    </HStack>
  )
}

const ContactUs = () => {
  return (
    <>
      <chakra.div
        style = {{
          alignItems:'center',
          textAlign:'center',
          paddingTop:'2rem',
          paddingBottom: '2rem',
        }}
        bg= 'black.500'
      >
        <Box
          bg='#4f46e5'
          justifyContent='center'
          borderRadius="2xl"
          minH='100vh'
          px={{ base: 6, md: 7 }}
          color='white'
          margin='20px'
        >
          {/* Header */}
          <Flex
            as='header'
            maxW='18rem'
            mx='auto'
            px={{ base: 4, md: 6 }}
            py='4'
            align='center'
            justify='space-between'
          >
            <Logo />
            <Box display={{ base: 'block', md: 'none' }}>
              <Menu size={28}/>
            </Box>
          </Flex>
        </Box>
      </chakra.div>
    </>
  )
}

export default ContactUs
