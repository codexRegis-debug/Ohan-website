/* About Us Page */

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
  ArrowUpRight,
  Menu,
  Lightbulb,
  ShieldCheck,
  Globe,
  type LucideIcon,
} from 'lucide-react'
import { FC } from 'react'

/* ------ Types ------ */
type Value = {
  icon: LucideIcon;
  title: string;
  desc: string;
}

type Stat = {
  value: string;
  label: string;
}

type MileStone = {
  year: string;
  title: string;
  desc: string;
}

const VALUES: Value[] = [
  {
    icon: Lightbulb,
    title: 'Clarity and Excellence',
    desc: 'We make everything simple in the world of afiliate marketing',
  },
  {
    icon: Heart,
    title: 'Students First',
    desc: 'Every lesson is made with students in mind',
  },
  {
    icon: ShieldCheck,
    title: 'Built on trust',
    desc: 'We do what we teach, no hidden prices',
  },
  {
    icon: Globe,
    title: 'Made for everyone',
    desc: 'Accessibke, affordable, and made for anyone to learn',
  },
]

const STATS: Stat[] = [
  { value: '50k+', label: 'People served' },
  { value: '120+', label: 'Cities reached' },
  { value: '4.9 / 5', label: 'Average rating' },
]

const MILESTONES: MileStone[] = [
  {
    year: '2024',
    title: 'It started with a problem',
    desc: 'We noticed people struggle unguided in the affiliate marketing space'
  },
  {
    year: '2025',
    title: 'We began',
    desc: 'We encouraged as many people as we could',
  },
  {
    year: '2026',
    title: 'A community, not just a product',
    desc: 'Today Ohan is a growing community of experts and learners in the afiliate space.'
  },
]

// -------- Logo --------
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

const ValueCard: FC<Value> = ({ icon: Icon, title, desc }) => {
  return (
    <Box
      bg='#141414'
      border='1px solid'
      borderColor='whiteAlpha.100'
      p={{ base: 6, md: 7 }}
      _hover={{ borderColor: 'whiteAlpha.300', transform: 'translate(-4px)' }}
      transition='all 0.2s'
    >
      <Flex
        w='2rem'
        h='2rem'
        bg='whiteAlpha.100'
        borderRadius='xl'
        align='center'
        justify='center'
        color='#FDF6E9'
      >
        <Icon size={22} strokeWidth={1.8}/>
      </Flex>
      <Heading fontSize='22px' fontWeight='600' color='#FDF6E9' mt='4'>
        {title}
      </Heading>
      <Text color='whiteAlpha.600' fontSize='16px' lineHeight='1.6' mt='2'>
        {desc}
      </Text>
    </Box>
  )
}

const AboutUs: FC = () => {
  return (
    <>
      <>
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

          {/* HERO - black card */}
          <Box px={{ base: 4, md: 5 }} pb='6'>
            <Box bg='black' color='#FDF6E9' borderRadius={{ base: '24px', md: '28px' }} maxW='1200px' mx='auto'>
              <Container maxW='1100px' py={{ base: 10, md: 16 }} px={{ base: 6, md: 10 }}>
                <Badge bg='whiteAlpha.100' color='#FDF6E9' borderRadius='full' px='3' py='1' fontSize='11px' fontWeight='600' letterSpacing='wide'>
                  ABOUT OHAN
                </Badge>

                <Heading fontSize={{ base: '44px', md: '72px' }} lineHeight='0.95' fontWeight='800' letterSpacing='-1.5px' mt='6'>
                  Bringing the world
                  <br />
                  <Text as='span' fontFamily='Georgia, serif' fontStyle='italic' fontWeight='400'>
                    of Affiliate Marketing
                  </Text>
                  <br />
                  to your doorstep
                </Heading>

               {/* STATS */}
                <Container maxW='1100px' py={{ base: 10, md: 14 }} >
                  <SimpleGrid columns={{ base: 2, md: 4 }} spacing='6'>
                    {STATS.map((s) => {
                      return  (
                        <VStack key={s.label} align='start' spacing='1'>
                          <Text fontSize={{ base: '32px', md: '40px' }} fontWeight='800' letterSpacing='-1px'>
                            {s.value}
                          </Text>
                          <Text color='white.600' fontSize='14px'>{s.label}</Text>
                        </VStack>
                      )
                    })}
                  </SimpleGrid>

                  {/* VALUES */}
                  <Flex align='center' gap='2' mt='16'>
                    <Compass size={22} />
                    <Heading fontSize={{ base: '32px', md:'44px' }} fontWeight='800' letterSpacing='-1px'>
                      What we stand for
                    </Heading>
                  </Flex>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing='4' mt='8'>
                    {VALUES.map((v) => {
                      return (
                        <ValueCard key={v.title} {...v} />
                      )
                    })}
                  </SimpleGrid>
                </Container>
                {/* STORY / MILESTONES */}
                <Box px={{ base: 3, md: 6 }} pb='6'>
                  <Box bg='black' color='#FDF6E9' borderRadius='28px' maxW='1200px' mx='auto'>
                    <Container maxW='1100px' py={{ base: 10, md: 14 }} px={{ base: 6, md: 10 }}>
                      <Heading>
                        Our Story
                      </Heading>
                      <Text color='whiteAlpha.600' mt='3' maxW='640px'>
                        From a small idea to a growing community.
                      </Text>
                      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap='4' mt='8'>
                        {MILESTONES.map((m) => {
                          return (
                            <GridItem key={m.year} bg='#141414' border='1px solid' borderColor='whiteAlpha.100' borderRadius='2xl' p='6'>
                              <Text fontWeight='800' fontSize='13px' letterSpacing='wide' color='whiteAlpha.500'>
                                {m.year}
                              </Text>
                              <Heading fontSize='22px' fontWeight='600' mt='3'>
                                {m.title}
                              </Heading>
                              <Text color='whiteAlpha.600' mt='2' lineHeight='1.6'>
                                {m.desc}
                              </Text>
                            </GridItem>
                          )
                        })}
                      </Grid>
                    </Container>

                    {/* FINAL CTA */}
                    <Box px={{ base: 3, md: 6 }} pb='6'>
                      <Box bg='#111' color='#FDF6E9' borderRadius='28px' maxW='1200px' mx='auto' textAlign='center'>
                        <Container maxW='800px' py={{ base: 12, md: 16 }}>
                          <Target size={32} style={{ margin: '0 auto' }}/>
                          <Heading fontSize={{ base: '32px', md: '48px' }} fontWeight='800' letterSpacing='-1px' mt='5' lineHeight='1.05'>
                            Come on this learning and earning journey
                          </Heading>
                          <Text color='whiteApha.600' mt='4' fontSize='17px'>
                            Join the thousands who chose clarity over complexity.
                          </Text>
                          <Button bg='#FDF6E9' color='#111' size='lg' borderRadius='full' px='8' mt='7' rightIcon={<ArrowRight size={18} />}>
                            Get started with Ohan
                          </Button>
                        </Container>
                      </Box>
                    </Box>

                    {/* FOOTER */}
                    <Flex maxW='1100px' mx='auto' px='6' py='8' justify='space-between' align='center' direction={{ base: 'column', md: 'row' }} gap='4' >
                      <Logo />
                      <Text color='whiteAlpha.500' fontSize='14px'>
                        2026 Ohan. All rights reserved.
                      </Text>
                    </Flex>
                  </Box>
                </Box>
              </Container>
            </Box>
          </Box>
        </Box>
      </>
    </>
  )
}

export default AboutUs
