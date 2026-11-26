/* About Us Page */
import NewAnime from '@/components/NewAnime.tsx';
import Effect from '@/animeanimations/Effect.jsx';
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
      <div
        style={{
          alignItems:'center',
          textAlign:'center',
          paddingTop:'300px',
          color:'white'
        }}
      >
        <Effect>
          <NewAnime
            text='About Us'
            content=' '
          >
            {/* --- */}
          </NewAnime>
        </Effect>
      </div>
      <>
        <Box bg='#4f46e5' minH='90vh' color='white'>
          {/* Header */}
          <Flex
            as='header'
            maxW='20rem'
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
          <Box px={{ base: 3, md: 4 }} pb='6'>

          </Box>
        </Box>
      </>
    </>
  )
}

export default AboutUs
