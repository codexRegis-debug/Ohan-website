/* Features card */

import { Box, VStack, Text, SimpleGrid } from '@chakra-ui/react'

type Feature = {
  text: string;
  content: string;
}

const listItems: Feature[] = [
  {
    text: 'Free affiliate marketing training',
    content: 'Step-by-step guides, hook formulas, and content playbooks that teach you how to promote offers organically on TikTok, Instagram and Youtube'
  },
  {
    text: 'Curated affiliate offers that pay',
    content: 'Real brand patners (FaZe Clan, Pudgy Penguins, Blackout Bingo and more) paying real commissions per signup, install, or sale you drive'
  },
  {
    text: 'A 160K+ affiliate community',
    content: 'Daily live calls with vetted Mentors, a community that never sleeps, and people who actually share what is converting right now'
  },
]

const Features = () => {
  return (
    <>
      <Box bg='black'>
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={{ base: 6, md: 8 }}
          maxW='1100px'
          mx='auto'
        >
          {listItems.map((listItem) => {
            return (
              <Box
                key = {listItem.text}
                bg = '#5A4DFF'
                borderRadius = '16px'
                p = {{ base: 6, md: 8 }}
                margin = '2rem' 
                color = 'white'
                _hover = {{ transform: 'translateY(-2px)', transition: '0.2s' }}
              >
                <VStack align='start' spacing={4}>
                  <Text
                    fontSize={{ base: '26px', md: '30px' }}
                    fontWeight='400'
                    lineHeight='1.25'
                  >
                    {listItem.text}
                  </Text>
                  <Text
                    fontSize={{ base: '18px', md: '19px' }}
                    lineHeight='1.6'
                    color='whiteAlpha.800'
                  >
                    {listItem.content}
                  </Text>
                </VStack>
              </Box>
            )
          })}
        </SimpleGrid>
      </Box>
    </>
  )
}

export default Features
