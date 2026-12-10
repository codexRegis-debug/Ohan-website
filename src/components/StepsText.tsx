/*Steps*/
import { Box, VStack, Text, HStack } from '@chakra-ui/react'

type Step =  {
  text: string;
  message: string;
}

const someTexts: Step[] = [
  {
    text: 'Sign up free',
    message: '60 seconds, no card. Get instant access to the training',
  },
  {
    text: 'Pick an affiliate offer',
    message: 'Choose from curated offers that are actually converting right now',
  },
  {
    text: 'Post organically & earn commissions',
    message: 'Use our playbooks to post on TikTok, IG or youtube. Get paid for every conversion',
  },
]

const StepsText = () => {
  return (
    <>
      <Box bg='black' py={{ base: 6, md: 16 }} px={4}>
        <VStack spacing={{ base: 6, md: 6 }} maxW='800px' mx='auto' align='stretch'>
          <Text
            textAlign='center'
            fontSize={{ base: '30px', md: '36px' }}
            fontWeight='400'
            color='whiteAlpha.500'
            mb={2}
          >
            Three steps, no fluff.
          </Text>
          {someTexts.map((someText) => {
            return (
              <Box
                key={someText.text}
                bg='#121212'
                borderRadius='24px'
                px={{ base: 5, md: 7 }}
                py={{ base: 6, md: 7 }}
              >
                <HStack align='start' spacing={{ base: 4, md: 8 }}>
                  <Text
                    flexShrink={0}
                    w={{ base: '110px', md: '145px' }}
                    fontSize={{ base: '22px', md: '26px' }}
                    fontWeight='400'
                    lineHeight='1.3'
                    color='white'
                  >
                    {someText.text}
                  </Text>
                  <Text
                    flex='1'
                    fontSize={{ base: '18px', md: '19px' }}
                    lineHeight='1.5'
                    color='whiteAlpha.500'
                    pt='2px'
                  >
                    {someText.message}
                  </Text>
                </HStack>
              </Box>
            )
          })}
        </VStack>
      </Box>
    </>
  )
}

export default StepsText
