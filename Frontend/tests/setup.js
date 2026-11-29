import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'
Object.defineProperty(window, 'matchMedia', { value: vi.fn().mockImplementation(query => ({ matches: false, media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() {} })) })
global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
Element.prototype.scrollIntoView = () => {}
// jsdom has no document.fonts; Mantine's auto-growing Textarea (the code editor) listens to it.
if (!document.fonts) Object.defineProperty(document, 'fonts', { value: { addEventListener() {}, removeEventListener() {}, ready: Promise.resolve() } })
