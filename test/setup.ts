import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Nettoyage du DOM après chaque test
afterEach(() => {
  cleanup()
})
