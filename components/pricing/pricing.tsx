import {
  Box,
  Button,
  HStack,
  Heading,
  Icon,
  SimpleGrid,
  StackProps,
  Text,
  VStack,
  Flex,
} from '@chakra-ui/react'
import { FiCheck } from 'react-icons/fi'
import NextLink from "next/link"

import React from 'react'

import {
  ButtonLink,
  ButtonLinkProps,
} from '#components/button-link/button-link'
import { BackgroundGradient } from '#components/gradients/background-gradient'
import { Section, SectionProps, SectionTitle } from '#components/section'

export interface PricingPlan {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  price?: React.ReactNode
  features?: Array<PricingFeatureProps | null>
  action: ButtonLinkProps & { label?: string; disabled?: boolean }
  isRecommended?: boolean
}

export interface PricingProps extends SectionProps {
  description: React.ReactNode
  plans: Array<PricingPlan>
}

export const Pricing: React.FC<PricingProps> = (props) => {
  const { children, plans, title, description, ...rest } = props

  return (
    <Section id="pricing" pos="relative" {...rest}>
      <BackgroundGradient height="100%" />
      <Box zIndex="2" pos="relative">
        <SectionTitle title={title} description={description}></SectionTitle>

        {/* Center grid */}
        <Flex justify="center">
          <SimpleGrid columns={[1, null, 2]} spacing={8} maxW="900px">
            {plans?.map((plan) => (
              <PricingBox
                key={plan.id}
                title={plan.title}
                description={plan.description}
                price={plan.price}
                sx={
                  plan.isRecommended
                    ? {
                        borderColor: 'primary.500',
                        _dark: {
                          borderColor: 'primary.500',
                          bg: 'blackAlpha.300',
                        },
                      }
                    : {}
                }
              >
                {plan.features && (
                  <PricingFeatures>
                    {plan.features.map((feature, i) =>
                      feature ? (
                        <PricingFeature key={i} {...feature} />
                      ) : (
                        <br key={i} />
                      ),
                    )}
                  </PricingFeatures>
                )}

                <Button
                  as={plan.action.disabled ? undefined : NextLink}
                  href={plan.action.href}
                  download
                  size="lg"
                  bgGradient={
                    plan.action.disabled
                      ? undefined
                      : "linear(to-r, primary.500, accent.500)"
                  }
                  color={plan.action.disabled ? "gray.400" : "white"}
                  _hover={
                    plan.action.disabled
                      ? {}
                      : {
                          bgGradient: "linear(to-r, primary.400, accent.400)",
                          transform: "scale(1.02)",
                          transition: "all 0.2s ease-in-out",
                        }
                  }
                  _active={
                    plan.action.disabled
                      ? {}
                      : {
                          bgGradient: "linear(to-r, primary.600, accent.600)",
                        }
                  }
                  isDisabled={plan.action.disabled}
                >
                  {plan.action.label}
                </Button>
              </PricingBox>
            ))}
          </SimpleGrid>
        </Flex>

        {children}
      </Box>
    </Section>
  )
}

const PricingFeatures: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  return (
    <VStack align="stretch" justifyContent="stretch" spacing="4" mb="8" flex="1">
      {children}
    </VStack>
  )
}

export interface PricingFeatureProps {
  title: React.ReactNode
  iconColor?: string
}

const PricingFeature: React.FC<PricingFeatureProps> = (props) => {
  const { title, iconColor = 'primary.500' } = props
  return (
    <HStack>
      <Icon as={FiCheck} color={iconColor} />
      <Text flex="1" fontSize="sm">
        {title}
      </Text>
    </HStack>
  )
}

export interface PricingBoxProps extends Omit<StackProps, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  price?: React.ReactNode
}

const PricingBox: React.FC<PricingBoxProps> = (props) => {
  const { title, description, price, children, ...rest } = props
  return (
    <VStack
      zIndex="2"
      bg="whiteAlpha.600"
      borderRadius="md"
      p="8"
      flex="1 0"
      alignItems="stretch"
      border="1px solid"
      borderColor="gray.400"
      maxW="400px"
      _dark={{
        bg: 'blackAlpha.300',
        borderColor: 'gray.800',
      }}
      {...rest}
    >
      <Heading as="h3" size="md" fontWeight="bold" fontSize="lg" mb="2">
        {title}
      </Heading>
      {description && <Box color="muted">{description}</Box>}
      {price && (
        <Box fontSize="2xl" fontWeight="bold" py="4">
          {price}
        </Box>
      )}
      <VStack align="stretch" justifyContent="stretch" spacing="4" flex="1">
        {children}
      </VStack>
    </VStack>
  )
}
