import Image from 'next/image'
import { Box } from '@chakra-ui/react'

interface LogoProps {
  width?: number
  height?: number
  [key: string]: any
}

export const DiktisaintekLogo: React.FC<LogoProps> = (props) => {
  const { width, height, ...rest } = props
  return (
    <Box {...rest}>
      <Image 
        src="/static/favicons/diktisaintek.png"
        alt="Diktisaintek" 
        width={width} 
        height={height}
      />
    </Box>
  )
}
