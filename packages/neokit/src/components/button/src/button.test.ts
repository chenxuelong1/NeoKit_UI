import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from './Button.vue'

describe('Button', () => {
  // 1. Rendering
  describe('Rendering', () => {
    it('renders correctly with default props', () => {
      const wrapper = mount(Button, {
        slots: { default: 'Click me' },
      })
      expect(wrapper.text()).toBe('Click me')
      expect(wrapper.classes()).toContain('nk-button')
    })

    it('renders as <a> tag when href is set', () => {
      const wrapper = mount(Button, {
        props: { href: 'https://example.com' },
      })
      expect(wrapper.element.tagName).toBe('A')
      expect(wrapper.attributes('href')).toBe('https://example.com')
    })

    it('renders as <button> tag by default', () => {
      const wrapper = mount(Button)
      expect(wrapper.element.tagName).toBe('BUTTON')
    })

    it('sets rel="noopener noreferrer" when target="_blank"', () => {
      const wrapper = mount(Button, {
        props: { href: '/page', target: '_blank' },
      })
      expect(wrapper.attributes('rel')).toBe('noopener noreferrer')
    })
  })

  // 2. Props
  describe('Props', () => {
    it.each(['primary', 'secondary', 'text', 'link', 'dashed'])(
      'renders correct class for type=%s',
      (type) => {
        const wrapper = mount(Button, { props: { type } })
        expect(wrapper.classes()).toContain(`nk-button--${type}`)
      },
    )

    it.each(['mini', 'small', 'medium', 'large'])(
      'renders correct class for size=%s',
      (size) => {
        const wrapper = mount(Button, { props: { size } })
        expect(wrapper.classes()).toContain(`nk-button--${size}`)
      },
    )

    it('applies disabled state correctly', () => {
      const wrapper = mount(Button, { props: { disabled: true } })
      expect(wrapper.classes()).toContain('nk-button--disabled')
      expect(wrapper.attributes('aria-disabled')).toBe('true')
    })

    it('shows loading spinner when loading=true', () => {
      const wrapper = mount(Button, { props: { loading: true } })
      expect(wrapper.classes()).toContain('nk-button--loading')
      expect(wrapper.attributes('aria-busy')).toBe('true')
      expect(wrapper.find('.nk-button__spinner').exists()).toBe(true)
    })

    it('renders with correct html type', () => {
      const wrapper = mount(Button, { props: { htmlType: 'submit' } })
      expect(wrapper.attributes('type')).toBe('submit')
    })

    it('applies block class', () => {
      const wrapper = mount(Button, { props: { block: true } })
      expect(wrapper.classes()).toContain('nk-button--block')
    })

    it('applies round class', () => {
      const wrapper = mount(Button, { props: { round: true } })
      expect(wrapper.classes()).toContain('nk-button--round')
    })

    it('applies circle class', () => {
      const wrapper = mount(Button, { props: { circle: true } })
      expect(wrapper.classes()).toContain('nk-button--circle')
    })

    it('applies ghost class', () => {
      const wrapper = mount(Button, { props: { ghost: true } })
      expect(wrapper.classes()).toContain('nk-button--ghost')
    })

    it('applies danger class', () => {
      const wrapper = mount(Button, { props: { danger: true } })
      expect(wrapper.classes()).toContain('nk-button--danger')
    })

    it('applies icon-only class when icon is set without slot', () => {
      const wrapper = mount(Button, { props: { icon: 'search' } })
      expect(wrapper.classes()).toContain('nk-button--icon-only')
    })
  })

  // 3. Events
  describe('Events', () => {
    it('emits click event', async () => {
      const wrapper = mount(Button)
      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeTruthy()
    })

    it('does not emit click when disabled', async () => {
      const wrapper = mount(Button, { props: { disabled: true } })
      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('does not emit click when loading', async () => {
      const wrapper = mount(Button, { props: { loading: true } })
      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('emits click on Space key', async () => {
      const wrapper = mount(Button)
      await wrapper.trigger('keydown.space')
      expect(wrapper.emitted('click')).toBeTruthy()
    })

    it('emits click on Enter key', async () => {
      const wrapper = mount(Button)
      await wrapper.trigger('keydown.enter')
      expect(wrapper.emitted('click')).toBeTruthy()
    })
  })

  // 4. Accessibility
  describe('a11y', () => {
    it('has button role when rendered as link', () => {
      const wrapper = mount(Button, { props: { href: '/path' } })
      expect(wrapper.attributes('role')).toBe('button')
    })

    it('sets aria-label for icon-only button', () => {
      const wrapper = mount(Button, { props: { icon: 'search', circle: true } })
      expect(wrapper.attributes('aria-label')).toBe('search')
    })

    it('is not focusable when disabled', () => {
      const wrapper = mount(Button, { props: { disabled: true } })
      expect(wrapper.attributes('tabindex')).toBe('-1')
    })

    it('is focusable by default', () => {
      const wrapper = mount(Button)
      expect(wrapper.attributes('tabindex')).toBe('0')
    })
  })

  // 5. Edge cases
  describe('Edge Cases', () => {
    it('handles very long text gracefully', () => {
      const longText = 'A'.repeat(100)
      const wrapper = mount(Button, { slots: { default: longText } })
      expect(wrapper.text()).toBe(longText)
    })

    it('renders correctly with empty slot', () => {
      const wrapper = mount(Button)
      expect(wrapper.find('.nk-button__text').exists()).toBe(false)
    })

    it('does not pass type attr to <a> tag', () => {
      const wrapper = mount(Button, {
        props: { href: '/path', htmlType: 'submit' },
      })
      expect(wrapper.attributes('type')).toBeUndefined()
    })
  })
})
