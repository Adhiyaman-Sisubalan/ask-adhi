'use client'

import React from 'react'
import ChipRow from './ChipRow'
import TypingIndicator from './TypingIndicator'

interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
  chips?: string[]
  showChips?: boolean
  thinkingPhrase?: string
  globalStreaming?: boolean
  onChipSelect: (chip: string) => void
  isLimitMessage?: boolean
}

const TECH_KEYWORDS = [
  // Languages
  'Java', 'Python', 'TypeScript', 'JavaScript', 'C#',
  // Frameworks
  'Spring Boot', 'Spring', 'Apache Spark', 'Spark',
  'Apache Kafka', 'Kafka', 'React', 'Next.js', 'Hibernate',
  '.NET', 'WPF', 'LangGraph', 'CrewAI', 'LangChain',
  // AI and agents
  'Claude', 'RAG', 'pgvector', 'Voyage AI', 'MCP',
  'OpenAI', 'LangChain',
  // Cloud and devops
  'AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Ansible',
  'GitLab', 'Vercel', 'Supabase',
  // Tools
  'SonarQube', 'Checkmarx', 'Control-M',
  // Domain
  'SIMM', 'Initial Margin', 'pgvector',
]

// Detects if content looks like a projects response
function detectProjectCards(text: string): boolean {
  return (
    text.includes('"name"') &&
    text.includes('"tech"') &&
    text.includes('"highlights"')
  )
}

// Detects if content looks like a skills response
function detectSkillCards(text: string): boolean {
  return (
    text.includes('"languages"') &&
    text.includes('"frameworks"')
  )
}

// Detects if content looks like an experience response
function detectExperienceCards(text: string): boolean {
  return (
    text.includes('"company"') &&
    text.includes('"role"') &&
    text.includes('"period"')
  )
}

// Project card renderer
function renderProjectCards(text: string): React.ReactNode {
  try {
    const projects = JSON.parse(text)
    if (!Array.isArray(projects)) return null
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              border: '0.5px solid var(--accent)',
              padding: '12px 16px',
              fontFamily: 'var(--font-term)',
              fontSize: 13,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              opacity: 0.95,
            }}
          >
            <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 14 }}>
              ❯ {p.name}
            </div>
            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {p.description}
            </div>
            {p.tech?.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {p.tech.map((t: string, j: number) => (
                  <span
                    key={j}
                    style={{
                      fontSize: 11,
                      padding: '2px 8px',
                      border: '0.5px solid var(--accent)',
                      color: 'var(--accent)',
                      opacity: 0.75,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            {p.highlights?.length > 0 && (
              <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {p.highlights.map((h: string, j: number) => (
                  <div key={j} style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                    // {h}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    )
  } catch {
    return null
  }
}

// Skills card renderer
function renderSkillCards(text: string): React.ReactNode {
  try {
    const skills = JSON.parse(text)
    if (typeof skills !== 'object') return null
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Object.entries(skills).map(([category, items], i) => (
          <div key={i} style={{ fontFamily: 'var(--font-term)', fontSize: 13 }}>
            <div style={{ color: 'var(--accent)', fontWeight: 700, marginBottom: 6 }}>
              // {category.replace(/_/g, ' ')}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(items as string[]).map((item, j) => (
                <span
                  key={j}
                  style={{
                    fontSize: 11,
                    padding: '2px 8px',
                    border: '0.5px solid var(--accent)',
                    color: 'var(--accent)',
                    opacity: 0.75,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  } catch {
    return null
  }
}

// Experience card renderer
function renderExperienceCards(text: string): React.ReactNode {
  try {
    const experience = JSON.parse(text)
    if (!Array.isArray(experience)) return null
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {experience.map((e, i) => (
          <div
            key={i}
            style={{
              border: '0.5px solid var(--accent)',
              padding: '12px 16px',
              fontFamily: 'var(--font-term)',
              fontSize: 13,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 14 }}>
              ❯ {e.role}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
              {e.company} · {e.location} · {e.period}
            </div>
            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {e.focus}
            </div>
          </div>
        ))}
      </div>
    )
  } catch {
    return null
  }
}

function highlightKeywords(text: string): React.ReactNode {
  const sorted = [...TECH_KEYWORDS].sort((a, b) => b.length - a.length)
  const escaped = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'g')

  const parts: React.ReactNode[] = []
  let last = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(<span key={`t-${last}`}>{text.slice(last, match.index)}</span>)
    }
    parts.push(
      <span
        key={`k-${match.index}`}
        style={{ color: 'var(--accent)', opacity: 0.85, fontWeight: 500 }}
      >
        {match[0]}
      </span>
    )
    last = match.index + match[0].length
  }

  if (last < text.length) {
    parts.push(<span key={`t-${last}`}>{text.slice(last)}</span>)
  }

  return parts.length > 0 ? parts : text
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} style={{ color: 'var(--accent)', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
          {part.slice(1, -1)}
        </em>
      )
    }
    return <span key={i}>{highlightKeywords(part)}</span>
  })
}

export default function MessageBubble({
  role,
  content,
  chips,
  showChips = true,
  thinkingPhrase,
  globalStreaming,
  onChipSelect,
  isLimitMessage,
}: MessageBubbleProps) {
  if (role === 'user') {
    return (
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-term)', fontSize: 14, flexShrink: 0 }}>
          ❯
        </span>
        <span style={{ fontFamily: 'var(--font-term)', fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7 }}>
          {content}
        </span>
      </div>
    )
  }

  // Parse follow-up line (last line starting with → or *→)
  const lines = content.split('\n')
  let followUpIndex = -1
  for (let i = lines.length - 1; i >= 0; i--) {
    const trimmed = lines[i].trim()
    if (trimmed.startsWith('→') || trimmed.startsWith('*→')) {
      followUpIndex = i
      break
    }
  }
  const bodyLines = followUpIndex > -1 ? lines.slice(0, followUpIndex) : lines
  const followUp = followUpIndex > -1
    ? lines[followUpIndex].replace(/^\*?→\s*/, '').replace(/\*$/, '').trim()
    : null
  const bodyText = bodyLines.join('\n').trim()

  return (
    <div style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {!bodyText && globalStreaming && (
        <TypingIndicator phrase={thinkingPhrase} />
      )}

      {bodyText && (() => {
        if (detectProjectCards(bodyText)) {
          const cards = renderProjectCards(bodyText)
          if (cards) return cards
        }
        if (detectSkillCards(bodyText)) {
          const cards = renderSkillCards(bodyText)
          if (cards) return cards
        }
        if (detectExperienceCards(bodyText)) {
          const cards = renderExperienceCards(bodyText)
          if (cards) return cards
        }
        return (
          <div style={{ fontFamily: 'var(--font-term)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
            {renderFormattedText(bodyText)}
          </div>
        )
      })()}
      {followUp && (
        <div style={{ fontFamily: 'var(--font-term)', fontSize: 13, color: 'var(--accent)', fontStyle: 'italic' }}>
          → {followUp}
        </div>
      )}
      {isLimitMessage && (
        <a
          href="https://www.linkedin.com/in/adhiyaman-sisubalan/"
          target="_blank"
          rel="noopener noreferrer"
          className="limit-cta-button"
          style={{ display: 'inline-block', alignSelf: 'flex-start' }}
        >
          → Connect on LinkedIn
        </a>
      )}
      {!isLimitMessage && showChips && chips && chips.length > 0 && (
        <ChipRow
          chips={chips}
          variant="contextual"
          onSelect={onChipSelect}
          disabled={globalStreaming}
        />
      )}
    </div>
  )
}
