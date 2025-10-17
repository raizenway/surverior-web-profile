import { HStack, Text } from '@chakra-ui/react'

export default {
  title: 'Tunggu apa lagi? Ayo bergabung menjadi Survenians sekarang!',
  description: 'Jadilah Survenians dan dapatkan beragam manfaatnya.',
  plans: [
    {
      id: 'download-apk',
      title: 'Download APK (Beta)',
      description: 'Dapatkan versi beta Surverior',
      isRecommended: true,
      action: {
        label: 'Download Now',
        href: '/package/placeholder.exe',
        download: true,
      },
    },
    {
      id: 'download-playstore',
      title: 'Download di Play Store',
      description: 'Segera hadir di Google Play Store',
      isRecommended: false,
      action: {
        label: 'Segera Hadir',
        href: '#',
        disabled: true,
      },
    },
  ],
}