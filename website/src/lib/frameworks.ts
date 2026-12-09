import { cookies } from 'next/headers'

export type Framework = (typeof frameworks)[number]
export const frameworks = ['react', 'vue', 'solid'] as const

const isFramework = (value: string): value is Framework => (frameworks as readonly string[]).includes(value)

export const getFramework = async (): Promise<Framework> => {
  const cookieStore = await cookies()
  const framework = cookieStore.get('framework')?.value ?? 'react'

  return isFramework(framework) ? framework : 'react'
}
