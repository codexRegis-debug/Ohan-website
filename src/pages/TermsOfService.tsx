/* Terms of Services */
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Link,
} from '@chakra-ui/react'

const TermsOfService = () => {
  return (
  <>
    <Container maxW='3xl' py={{ base: 8, md: 16 }}>
      <VStack align='start' gap={3} color='whiteAlpha.500'>
        <Box>
          <Heading>
            <Text color='fg.muted' mt={2}>
              Last updated: November 20, 2026
            </Text>
          </Heading>
        </Box>

        <Text>
          Welcome to OHAN. By using the website you
          agree these Terms. If you do not agree
          please do not use our Services.
        </Text>

        <VStack align='start' gap={3}>
          <Heading> Acceptance of Terms </Heading>
          <Text>
            By creating an account or using OHAN
            you confirm you are 18 or older, or have
            permission from parents/guardians, and
            that the information provided is accurate
          </Text>
        </VStack>

        <VStack align='start' gap={3}>
          <Heading> Your Account </Heading>
          <Text>
            You are responsible for keeping
            account credentials secure.Notify us
            immediatelyif you suspect unauthorized
            access.
          </Text>
        </VStack>

        <VStack align='start' gap={3}>
          <Heading> Termination </Heading>
          <Text>
            We may suspend your account
            if you violate these terms.You
            may delete your account at any time
            fromt Settings.
          </Text>
        </VStack>

        <VStack align='start' gap={3}>
          <Heading> Limittation of Liability </Heading>
          <Text>
            To the maximum extent permitted
            permitted by law, OHAN is not
            liable for indirect, incidental,
            or consequential damages.
          </Text>
        </VStack>

        <VStack align='start' gap={3}>
          <Heading> Changes to Terms </Heading>
          <Text>
            We may update these Terms and
            Services. Continued use after changes
            signifies acceptance of the changes.
          </Text>
        </VStack>

        <VStack align='start' gap={3}>
          <Heading> Contact Us </Heading>
          <Text>
            Quetions? Contact us at {' '}
            <Link color='brand.500' href=''>
              support@ohan.app
            </Link>
          </Text>
        </VStack>

      </VStack>
    </Container>
  </>
  )
}

export default TermsOfService
