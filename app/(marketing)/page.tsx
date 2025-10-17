'use client'

import NextLink from "next/link"
import {
  Box,
  Button,
  ButtonGroup,
  Container,
  Flex,
  HStack,
  Heading,
  Icon,
  IconButton,
  Stack,
  Tag,
  Text,
  VStack,
  Wrap,
  useClipboard,
} from '@chakra-ui/react'
import { Br, Link } from '@saas-ui/react'
import type { Metadata, NextPage } from 'next'
import Image from 'next/image'
import {
  FiArrowRight,
  FiAward,
  FiBox,
  FiCheck,
  FiCode,
  FiCopy,
  FiFlag,
  FiGrid,
  FiLock,
  FiPocket,
  FiSearch,
  FiSliders,
  FiSmile,
  FiTerminal,
  FiThumbsUp,
  FiToggleLeft,
  FiTrendingUp,
  FiUserPlus,
  FiUsers,
  FiZap,
} from 'react-icons/fi'

import * as React from 'react'

import { ButtonLink } from '#components/button-link/button-link'
import { Faq } from '#components/faq'
import { Features } from '#components/features'
import { BackgroundGradient } from '#components/gradients/background-gradient'
import { Hero } from '#components/hero'
import {
  Highlights,
  HighlightsItem,
  HighlightsTestimonialItem,
} from '#components/highlights'
import { ChakraLogo, NextjsLogo } from '#components/logos'
import { FallInPlace } from '#components/motion/fall-in-place'
import { Pricing } from '#components/pricing/pricing'
import { Testimonial, Testimonials } from '#components/testimonials'
import { Em } from '#components/typography'
import faq from '#data/faq'
import pricing from '#data/pricing'
import testimonials from '#data/testimonials'
import { DiktisaintekLogo } from '#components/logos/diktisaintek'
import { PKMLogo } from '#components/logos/pkm'
import { PolbanLogo } from '#components/logos/polban'


const Home: NextPage = () => {
  return (
    <Box>
      <HeroSection />

      <MasalahSection />
      
      <SolusiSection />

      <FiturSection />

      <TestimonialsSection />

      <PricingSection />

      {/* <FaqSection /> */}
    </Box>
  )
}

const HeroSection: React.FC = () => {
  return (
    <Box position="relative" overflow="hidden">
      <BackgroundGradient height="100%" zIndex="-1" />
      <Container maxW="container.xl" pt={{ base: 40, lg: 60 }} pb="40">
        <Stack direction={{ base: 'column', lg: 'row' }} alignItems="center">
          <Hero
            id="home"
            justifyContent="flex-start"
            px="0"
            title={
              <FallInPlace>
                Surverior
                <Br />
              </FallInPlace>
            }
            description={
              <FallInPlace delay={0.4} fontWeight="medium">
                <Em>Surverior</Em> adalah pioneer penyedia layanan survei akademisi di Indonesia.{' '}
                <Br /> Platform survei berbasis komunitas dengan AI dan Gamifikasi.<Br />{' '}
              </FallInPlace>
            }
          >
            <FallInPlace delay={0.8}>
              <VStack alignItems="flex-start" spacing="4" mb="8">

                <HStack pt="4" pb="12" spacing="8">
                  <Text color="muted" fontSize="lg">
                    Supported By
                  </Text>
                  <DiktisaintekLogo width={120} height={30} /><PKMLogo width={70} height={90} /><PolbanLogo width={35} height={35} />
                </HStack>
              </VStack>

              <ButtonGroup spacing={4} alignItems="center">
                <Button
                  as={NextLink}
                  href="/package/placeholder.exe"
                  download
                  size="lg"
                  bgGradient="linear(to-r, primary.500, accent.500)"
                  color="white"
                  _hover={{
                    bgGradient: "linear(to-r, primary.400, accent.400)",
                    transform: "scale(1.02)",
                    transition: "all 0.2s ease-in-out",
                  }}
                  _active={{
                    bgGradient: "linear(to-r, primary.600, accent.600)",
                  }}
                >
                  Download Now
                </Button>
                <ButtonLink
                  size="lg"
                  href="https://www.tinyurl.com/Surverior-Batch-1"
                  variant="outline"
                  rightIcon={
                    <Icon
                      as={FiArrowRight}
                      sx={{
                        transitionProperty: 'common',
                        transitionDuration: 'normal',
                        '.chakra-button:hover &': {
                          transform: 'translate(5px)',
                        },
                      }}
                    />
                  }
                >
                  Sign Up
                </ButtonLink>
              </ButtonGroup>
            </FallInPlace>
          </Hero>
          <Box
            height="600px"
            position="absolute"
            display={{ base: 'none', lg: 'block' }}
            left={{ lg: '60%', xl: '55%' }}
            width="80vw"
            maxW="1100px"
            margin="0 auto"
          >
            <FallInPlace delay={1}>
              <Box overflow="hidden" height="100%">
                <HStack spacing="3" alignItems="flex-end" height="100%">
                  <Image
                    src="/static/screenshots/home.png"
                    width={254}
                    height={498}
                    alt="Home"
                    quality="100"
                    priority
                  />
                  <Image
                    src="/static/screenshots/kuesioner-2.png"
                    width={318}
                    height={504}
                    alt="Kuesioner"
                    quality="100"
                    priority
                  />
                </HStack>
              </Box>
            </FallInPlace>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}

const MasalahSection = () => {
  return (
    <Features
      id="masalah"
      title={
        <Heading
          lineHeight="short"
          fontSize={['2xl', null, '4xl']}
          textAlign="left"
          as="p"
        >
          Masalah yang kian
          <Br /> terjadi dikala survei.
        </Heading>
      }
      description={
        <>
          Dibalik populernya metode survei online dalam pengumpulan data. masih banyak tantangan yang
          menghambat kualitas data, seperti rendahnya
        </>
      }
      align="left"
      columns={[1, 2, 3]}
      iconSize={4}
      features={[
        {
          title: 'Rendahnya Partisipasi.',
          icon: FiBox,
          description:
            'Kebanyakan responden mengisi tanpa merasa ada urgensi dalam mengisi.',
          variant: 'inline',
        },
        {
          title: 'Respon jawaban asal-asalan.',
          icon: FiLock,
          description:
            'Jika responden tidak termotivasi, mereka cenderung memberikan jawaban yang asal-asalan.',
          variant: 'inline',
        },
        {
          title: 'Entri ganda.',
          icon: FiSearch,
          description:
            'Survei konvensional memiliki potensi akan adanya entri ganda.',
          variant: 'inline',
        },
        {
          title: 'Kualitas responden tidak terverifikasi.',
          icon: FiUserPlus,
          description:
            'Survei yang dilakukan dengan metode konvensional sulit untuk memverifikasi kualitas dan kualifikasi responden.',
          variant: 'inline',
        },
        {
          title: 'Risiko pelanggaran etika',
          icon: FiFlag,
          description:
            "Potensi adanya pelanggaran etika seperti anonimitas dan informed consent yang tidak terjamin.",
          variant: 'inline',
        }
      ]}
    />
  )
}

const SolusiSection = () => {
  return (
      <Features
        id="solusi"
        columns={[1, 2, 4]}
        iconSize={4}
        innerWidth="container.xl"
        pt="20"
        title={
        <Heading
          lineHeight="short"
          fontSize={['2xl', null, '4xl']}
          textAlign="left"
          as="p"
        >
          Bagaimana
          <Br /> Solusinya?
        </Heading>
      }
        features={[
          {
            title: 'Insentif Responden',
            icon: FiSmile,
            description: 'Berikan tribut atau reward kepada responden yang telah berpartisipasi dalam survei Anda.',
            iconPosition: 'left',
            delay: 0.6,
          },
          {
            title: 'Apresiasi Responden',
            icon: FiGrid,
            description:
              'Berikan penghargaan atau pengakuan kepada responden yang telah memberikan jawaban.',
            iconPosition: 'left',
            delay: 1,
          },
          {
            title: 'Responden Terfilter',
            icon: FiSliders,
            description:
              'Pastikan hanya responden yang sesuai kriteria yang dapat mengisi survei Anda.',
            iconPosition: 'left',
            delay: 0.8,
          },
          {
            title: 'Kuesioner Efektif dan Efisien',
            icon: FiThumbsUp,
            description:
              'Bangun kuesioner dengan efektif dan efisien bagi responden Anda.',
            iconPosition: 'left',
            delay: 1.1,
          },
        ]}
        reveal={FallInPlace}
      />
  )
}

const FiturSection = () => {
  const { value, onCopy, hasCopied } = useClipboard('yarn add @saas-ui/react')

  return (
    <Highlights
      id="features">
      <HighlightsItem
        colSpan={[1, null, 2]}
        title="Surverior-lah Jawabannya!"
      >
        <Text color="muted" fontSize="lg">
          Kami telah menyediakan berbagai kebutuhan penelitan Anda.
        </Text>
        <Wrap mt="8">
          {[
            'Report',
            'Publikasi',
            'Filtering',
            'Badges',
            'Referral',
            'Voucher',
            'Redeem Code',
            'Dan Lainnya'
          ].map((value) => (
            <Tag
              key={value}
              variant="subtle"
              colorScheme="purple"
              rounded="full"
              px="3"
            >
              {value}
            </Tag>
          ))}
        </Wrap>
      </HighlightsItem>
        <HighlightsItem>
          <Box
            bg="primary.500"
            borderRadius="full"
            boxSize="64px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={4}
          >
            <Icon as={FiUsers} boxSize="32px" color="white" />
          </Box>
          <Heading as="h3" size="md" textAlign="center" mb={2}>
            Filtering Responden
          </Heading>
          <Text color="muted" fontSize="lg" textAlign="left">
            Pilih responden yang sesuai dengan kriteria survei Anda untuk mendapatkan data yang lebih akurat dan relevan👥.
          </Text>
        </HighlightsItem>
        <HighlightsItem>
          <Box
            bg="primary.500"
            borderRadius="full"
            boxSize="64px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={4}
          >
            <Icon as={FiPocket} boxSize="32px" color="white" />
          </Box>
          <Heading as="h3" size="md" textAlign="center" mb={2}>
            Sistem Poin Dan Insentif Responden
          </Heading>
          <Text color="muted" fontSize="lg" textAlign="left">
            Tukarkan poin yang Anda dapatkan dengan berbagai insentif menarik dari Surverior! Bisa kamu tukarkan ke uang tunai lohh🤫
          </Text>
        </HighlightsItem>
        <HighlightsItem>
          <Box
            bg="primary.500"
            borderRadius="full"
            boxSize="64px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={4}
          >
            <Icon as={FiAward} boxSize="32px" color="white" />
          </Box>
          <Heading as="h3" size="md" textAlign="center" mb={2}>
            Gamifikasi dan Pencapaian
          </Heading>
          <Text color="muted" fontSize="lg" textAlign="left">
            Pertahankan posisi Anda di papan peringkat serta raih berbagai lencana ekslusif🏅
          </Text>
        </HighlightsItem>
        <HighlightsItem>
          <Box
            bg="primary.500"
            borderRadius="full"
            boxSize="64px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={4}
          >
            <Icon as={FiZap} boxSize="32px" color="white" />
          </Box>
          <Heading as="h3" size="md" textAlign="center" mb={2}>
            Questionnaire Building with AI
          </Heading>
          <Text color="muted" fontSize="lg" textAlign="left">
            Dapatkan rekomendasi pertanyaan terbaik untuk survei Anda dengan bantuan AI🧠
          </Text>
        </HighlightsItem>
    </Highlights>
  )
}

const TestimonialsSection = () => {
  const columns = React.useMemo(() => {
    return testimonials.items.reduce<Array<typeof testimonials.items>>(
      (columns, t, i) => {
        columns[i % 3].push(t)

        return columns
      },
      [[], [], []],
    )
  }, [])

  return (
    <Testimonials
      id="testimonials"
      title={testimonials.title}
      columns={[1, 2, 3]}
      innerWidth="container.xl"
    >
      <>
        {columns.map((column, i) => (
          <Stack key={i} spacing="8">
            {column.map((t, i) => (
              <Testimonial key={i} {...t} />
            ))}
          </Stack>
        ))}
      </>
    </Testimonials>
  )
}

const PricingSection = () => {
  return (
    <Pricing {...pricing}>
      <Text p="8" textAlign="center" color="muted">
        Pengembangan Surverior terus berlanjut! Jika Anda memiliki pertanyaan atau butuh bantuan, jangan ragu untuk menghubungi kami di{' '}
      </Text>
    </Pricing>
  )
}

// const FaqSection = () => {
//   return <Faq {...faq} />
// }

export default Home
