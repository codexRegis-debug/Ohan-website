/* Contact Page */
import NewAnime from '@/components/NewAnime.tsx';
import Effect from '@/animeanimations/Effect.jsx';
import { chakra } from '@chakra-ui/react'

const ContactUs = () => {
  return (
    <>
      <chakra.div
        style = {{
          alignItems:'center',
          textAlign:'center',
          paddingTop:'15rem',
          paddingBottom: '15rem',
        }}
        bg= 'black.500'
      >
        <Effect>
          <NewAnime
            text='Contact us here!'
            content='Phone Number(s): 08175206448'
            secondContent='Whatsapp: 08175206448'
          />
        </Effect>
        <br/>
      </chakra.div>
    </>
  )
}

export default ContactUs
