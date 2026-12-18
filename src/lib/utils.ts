import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const VIPS_CONTACT = {
  brand: 'VIPS India',
  city: 'Ahmedabad, Gujarat',
  address: '402, Textile Trade Tower, Maskati Market, Kalupur, Ahmedabad - 380002, Gujarat',
  phoneDisplay: '+91 93744 42511',
  phoneRaw: '919374442511',
  whatsappUrl:
    'https://wa.me/919374442511?text=Hello%20VIPS%20India%2C%20I%20would%20like%20to%20enquire%20about%20wholesale%20kurtis.',
  email: 'wholesale@vipsindia.com',
  hours: 'Mon – Sat · 10:00 AM – 7:30 PM IST',
} as const
