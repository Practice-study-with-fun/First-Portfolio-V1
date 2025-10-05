import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import showcaseimage from '@/../public/final-hero-image.png'
import {CarouselDemo} from '@/components/slidbar'

const HeroSection = () => {
  return (
    <section className='flex min-h-[calc(100dvh-4rem)] flex-1 flex-col justify-between gap-12 overflow-x-hidden pt-8 sm:gap-16 sm:pt-16 lg:gap-24 lg:pt-24 bg-custom-dark'>
      {/* Hero Content */}
      <div className='mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-8'>
        <div className='bg-gray-800 flex items-center gap-2.5 rounded-full border border-gray-700 px-3 py-2'>
          <Badge className='rounded-full bg-indigo-400 text-gray-900'>AI-Powered</Badge>
          <span className='text-custom-white'>Solution for client-facing businesses</span>
        </div>

        <h1 className='text-3xl leading-[1.29167] font-bold text-balance text-custom-white sm:text-4xl lg:text-5xl'>
          Empowering Businesses with Modern,
          <br />
          <span className='relative'>
             Scalable 
            <svg
              width='223'
              height='12'
              viewBox='0 0 223 12'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              className='absolute inset-x-0 bottom-0 w-full translate-y-1/2 max-sm:hidden'
            >
              <path
                d='M1.11716 10.428C39.7835 4.97282 75.9074 2.70494 114.894 1.98894C143.706 1.45983 175.684 0.313587 204.212 3.31596C209.925 3.60546 215.144 4.59884 221.535 5.74551'
                stroke='url(#paint0_linear_10365_68643)'
                strokeWidth='2'
                strokeLinecap='round'
              />
              <defs>
                <linearGradient
                  id='paint0_linear_10365_68643'
                  x1='18.8541'
                  y1='3.72033'
                  x2='42.6487'
                  y2='66.6308'
                  gradientUnits='userSpaceOnUse'
                >
                  <stop stopColor='var(--primary)' />
                  <stop offset='1' stopColor='var(--primary-foreground)' />
                </linearGradient>
              </defs>
            </svg>
          </span>{' '}
          Web Applications
        </h1>

        <p className='text-custom-white'>
          Design. Develop. Deploy. Your Digital Vision, Realized.
          <br />
          Where Creativity Meets Code – Full Stack Web Development
        </p>

        <Button size='lg' asChild className='bg-indigo-400 text-gray-900 hover:bg-indigo-300'>
          <a href='#'>Try It Now</a>
        </Button>
      </div>

      {/* Image */}
      {/* <Image
        src={showcaseimage}
        height={200}
        width={400}
        priority
        alt='Dishes'
        className='min-h-67 w-full object-cover'
      /> */}
      <CarouselDemo />

    </section>
  )
}

export default HeroSection