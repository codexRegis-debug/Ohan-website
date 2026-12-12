/* Privacy Policy Page */
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Link,
  List,
} from '@chakra-ui/react'

const PrivacyPolicy = () => {
  return (
    <>
      <Container maxW='3xl' py={{ base: 8, md: 16 }}>
        <VStack align='start' gap={6} color='whiteAlpha.500'>
          <Box>
            <Heading size='2xl'>
              Privacy Policy
            </Heading>
            <Text color='fg.muted' mt={2}>
              Last update: November 19, 2026
            </Text>
          </Box>

          <Text>
            At OHAN, we respect your privacy. This policy explains
            what we collect, why, and how you can control it.
          </Text>

          <VStack align='start' gap={3}>
            <Heading size='lg'>1. Information we collect</Heading>
            <Text>We collect:</Text>
            <List.Root pl={4} gap={1}>
              <List.Item><b>Account info:</b> name, email, password (hashed)</List.Item>
              <List.Item><b>Usage info:</b> pages visited, features used</List.Item>
              <List.Item><b>Content you provide:</b>uploads, preferences</List.Item>
              <List.Item><b>Technical info:</b>IP addresss, browser</List.Item>
            </List.Root>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>How We Use It</Heading>
            <Text>
              We use your data to improvethe services,
              personalize your experiences and comply with
              legal obligations. We do not sell personal data.
            </Text>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>Cookies and Analytics</Heading>
            <Text>
              We use essential cookies to keep you logged in.
              You can control cookies in your browser settings.
            </Text>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>Data Security</Heading>
            <Text>
              We use encryption and secure hosting.
              We follow industry best practices to
              protect your data
            </Text>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>Data Retention</Heading>
            <Text>
              We keep your data while your account is active.
              Once any account is deleted, the data is deleted unless
              it is retained for legal reasons
            </Text>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>Changes</Heading>
            <Text>
              These policies may be subject to change
              and all customers will be notified via email
              or in-app notices
            </Text>
          </VStack>

          <VStack align='start' gap={3}>
            <Heading size='lg'>Contact</Heading>
            <Text>
              Questions about your privacy?{' '}
              <Link color='brand.500' href='mailto:privacy@ohan.app'>
                privacy@ohan.app
              </Link>
            </Text>
          </VStack>
        </VStack>
      </Container>
    </>
  )
}

export default PrivacyPolicy
