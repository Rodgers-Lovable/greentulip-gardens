'use client'

import { useId, useState } from 'react'
import { LuChevronDown } from 'react-icons/lu';
import { cn } from '@/lib/utils'

interface FAQItemProps {
  question: string
  answer: string
  /** Larger vertical padding, used on the main FAQs page. */
  spacious?: boolean
}

export function FAQItem({ question, answer, spacious = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div className="border-b border-sage/30">
      <button
        id={buttonId}
        type="button"
        className={cn('w-full flex items-center justify-between text-left', spacious ? 'py-5' : 'py-4')}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="font-medium text-forest pr-4">{question}</span>
        <LuChevronDown
          aria-hidden="true"
          className={cn('h-5 w-5 text-gold-text shrink-0 transition-transform', isOpen && 'rotate-180')}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? (spacious ? 'max-h-96 pb-5' : 'max-h-96 pb-4') : 'max-h-0'
        )}
      >
        <p className="text-muted-foreground">{answer}</p>
      </div>
    </div>
  )
}
