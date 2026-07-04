'use client'

import { useState, useRef, useEffect, KeyboardEvent } from 'react'

interface InputBarProps {
  onSubmit: (value: string) => void
  disabled: boolean
  shouldFocus: boolean
  onTyping?: () => void
  isLimitReached?: boolean
}

const TAP_HINT_KEY = 'askadhi-tap-hint-done'

export default function InputBar({ onSubmit, disabled, shouldFocus, onTyping, isLimitReached }: InputBarProps) {
  const [value, setValue] = useState('')
  const [showTapHint, setShowTapHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const prevShouldFocusRef = useRef<boolean>(true)
  const isTyping = value.length > 0

  // Initial focus — desktop only (mobile keyboard pop is disruptive)
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 640px)').matches
    if (!isMobile) {
      inputRef.current?.focus()
    }
    // One-time "tap to send" hint for first-time mobile visitors
    if (isMobile) {
      try {
        if (!localStorage.getItem(TAP_HINT_KEY)) setShowTapHint(true)
      } catch {
        // localStorage unavailable (private mode) — skip the hint
      }
    }
  }, [])

  // Re-focus when streaming completes (false → true transition), all devices
  useEffect(() => {
    if (shouldFocus && !prevShouldFocusRef.current) {
      inputRef.current?.focus()
    }
    prevShouldFocusRef.current = shouldFocus
  }, [shouldFocus])

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey && value.trim()) {
      e.preventDefault()
      submit()
    }
  }

  function submit() {
    const msg = value.trim()
    if (!msg || disabled) return
    if (showTapHint) {
      setShowTapHint(false)
      try {
        localStorage.setItem(TAP_HINT_KEY, '1')
      } catch {
        // localStorage unavailable — hint simply reappears next visit
      }
    }
    setValue('')
    onSubmit(msg)
  }

  if (isLimitReached) {
    return (
      <div className="shrink-0" style={{ background: 'var(--bg-primary)' }}>
        <div className="limit-cta-bar">
          <span className="limit-cta-text">
            // session limit reached — but the conversation doesn&apos;t have to end here
          </span>
          <a
            href="https://www.linkedin.com/in/adhiyaman-sisubalan/"
            target="_blank"
            rel="noopener noreferrer"
            className="limit-cta-button"
          >
            → Connect on LinkedIn
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="shrink-0 relative" style={{ borderTop: '0.5px solid var(--border-subtle)', background: 'var(--bg-primary)' }}>
      {showTapHint && isTyping && (
        <div className="tap-hint sm:hidden" aria-hidden="true">
          tap ↑ to send
        </div>
      )}
      <div className="input-hint px-[22px] pt-2">
        <span className="hidden sm:inline">
          // Ask me anything — work, opinions, what I&apos;m building, or what I think about AI
        </span>
        <span className="sm:hidden">
          // Ask me anything — work, opinions, what I&apos;m building
        </span>
      </div>
      <div className="flex items-center gap-2 px-[22px] min-h-[44px]">
        <span className="font-mono text-[14px] shrink-0" style={{ color: 'var(--accent)' }}>
          ❯
        </span>
        <input
          ref={inputRef}
          type="text"
          className="flex-1 bg-transparent border-none outline-none font-mono text-[16px] sm:text-[14px] min-h-[44px]"
          style={{ color: 'var(--text-primary)' }}
          placeholder="type your question..."
          value={value}
          onChange={(e) => { setValue(e.target.value); onTyping?.() }}
          onKeyDown={handleKey}
          disabled={disabled}
          aria-label="Message input"
        />
        {!isTyping && !disabled && (
          <span
            className="font-mono hidden sm:inline"
            style={{
              color: 'var(--accent)',
              animation: 'blink 1s step-end infinite',
              fontSize: '14px',
            }}
            aria-hidden="true"
          >
            ▋
          </span>
        )}
        <span className="hidden sm:inline font-mono text-[12px] shrink-0" style={{ color: 'var(--border)' }}>
          [enter ↵]
        </span>
        <button
          className="send-btn flex sm:hidden items-center justify-center w-11 h-11 rounded-full shrink-0 transition-opacity"
          style={{
            background: disabled || !value.trim() ? 'var(--border)' : 'var(--accent)',
            opacity: disabled ? 0.4 : 1,
          }}
          onClick={submit}
          disabled={disabled || !value.trim()}
          aria-label="Send message"
        >
          <span style={{ color: 'var(--bg-primary)', fontSize: 14 }}>↑</span>
        </button>
      </div>
    </div>
  )
}
