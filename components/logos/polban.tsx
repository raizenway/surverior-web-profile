import Image from 'next/image'
import { Box } from '@chakra-ui/react'

interface LogoProps {
  width?: number
  height?: number
  [key: string]: any
}

export const PolbanLogo: React.FC<LogoProps> = (props) => {
  const { width, height, ...rest } = props
  return (
    <Box {...rest}>
      <Image 
        src="/static/favicons/polban.png"
        alt="Polban" 
        width={width} 
        height={height}
      />
    </Box>
  )
}
