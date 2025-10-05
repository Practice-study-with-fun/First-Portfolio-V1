import { PhoneIcon, MailIcon } from 'lucide-react'

import ContactUs from '@/components/contact-us'
import { IconBrandGithub, IconBrandGithubCopilot, IconBrandGithubFilled, IconBrandYoutube, iconsList } from '@tabler/icons-react'

const contactInfo = [
  {
    title: 'Youtube',
    icon: IconBrandYoutube,
    description: 'Bipul  Roy'
  },
  {
    title: 'Github',
    icon: IconBrandGithub,
    description: 'Practice-Study-with\nFun'
  },
  {
    title: 'Email',
    icon: MailIcon,
    description: 'surjosharma8888@gmail.com\ndevelopwithbipul@gmail.com'
  },
  {
    title: 'Get in Touch',
    icon: PhoneIcon,
    description: '+8801537408702\n+8801537408702'
  }
]

const ContactUsPage = () => {
  return (
    <div className="bg-custom-dark min-h-screen">
      <ContactUs contactInfo={contactInfo} />
    </div>
  )
}

export default ContactUsPage
