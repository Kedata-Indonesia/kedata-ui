import { allComponents as Anatomies, createGradient } from '@zag-js/anatomy-icons'
import { css } from 'styled-system/css'
import { Box } from 'styled-system/jsx'

export const Anatomy = ({ id }: { id: string }) => {
  const Anatomy = Anatomies[id as keyof typeof Anatomies]
  if (!Anatomy) return null
  return (
    <Box my="8" style={{ background: createGradient('#3B82F6').value }} borderRadius="lg">
      <Anatomy
        accentColor="#3B82F6"
        className={css({
          maxW: '100%',
          h: 'auto',
        })}
      />
    </Box>
  )
}
