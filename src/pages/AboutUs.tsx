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
    title: '',
    desc: '',
  },
  {
    icon: ShieldCheck,
    title: '',
    desc: '',
  },
]

const STATS: Stat[] = []
const MILESTONES: MileStone[] = []

const AboutUs = () => {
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
    </>
  )
}

export default AboutUs
