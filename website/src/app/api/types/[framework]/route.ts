import type { NextRequest } from 'next/server'
import { types } from '.velite'

type Params = Promise<{ framework: string }>

export const GET = async (_: NextRequest, segmentData: { params: Params }) => {
  const { framework } = await segmentData.params
  const components = types.filter((type) => type.framework === framework).map((x) => x.component)

  return Response.json(components)
}
