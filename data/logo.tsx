import Image from 'next/image'
import { Box, useColorModeValue } from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionImage = motion(Image)

export const Logo: React.FC = (props) => {
    const logoSrc = useColorModeValue(
    '/static/favicons/surverior-portrait.png',
    '/static/favicons/surverior-portrait-white.png'
  )

  return (
    <Box {...props}>
      <Image 
        src={logoSrc}
        alt="Logo Surverior" 
        width={150} 
        height={40}
      />
    </Box>
  )
}
