'use client'

import React from 'react'
import Link from 'next/link'
import {
  Sparkles,
  Brain,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Dumbbell,
} from 'lucide-react'

interface ArticleRendererProps {
  content: string
  theme?: 'dark' | 'paper'
}

export default function ArticleRenderer({
  content,
  theme = 'dark',
}: ArticleRendererProps) {
  const isPaper = theme === 'paper'

  const blocks = React.useMemo(() => {
    const rawBlocks = content.split(/\r?\n\r?\n/)
    const parsedBlocks: any[] = []

    let inTable = false
    let tableRows: string[] = []

    rawBlocks.forEach((block) => {
      const trimmedBlock = block.trim()
      if (!trimmedBlock) return

      if (trimmedBlock.startsWith('|')) {
        inTable = true
        tableRows.push(...trimmedBlock.split(/\r?\n/))
        return
      } else if (inTable) {
        parsedBlocks.push({ type: 'table', rows: [...tableRows] })
        tableRows = []
        inTable = false
      }

      if (trimmedBlock.startsWith('# ')) {
        parsedBlocks.push({ type: 'h1', text: trimmedBlock.replace('# ', '') })
      } else if (trimmedBlock.startsWith('## ')) {
        parsedBlocks.push({ type: 'h2', text: trimmedBlock.replace('## ', '') })
      } else if (trimmedBlock.startsWith('### ')) {
        parsedBlocks.push({ type: 'h3', text: trimmedBlock.replace('### ', '') })
      } else if (trimmedBlock.startsWith('> ')) {
        const lines = trimmedBlock.split(/\r?\n/).map((line) => line.replace(/^>\s?/, ''))
        const firstLine = lines[0] || ''

        let alertType: 'note' | 'tip' | 'important' | 'warning' = 'note'
        const cleanLines = [...lines]

        if (firstLine.includes('[!NOTE]')) {
          alertType = 'note'
          cleanLines.shift()
        } else if (firstLine.includes('[!TIP]')) {
          alertType = 'tip'
          cleanLines.shift()
        } else if (firstLine.includes('[!IMPORTANT]')) {
          alertType = 'important'
          cleanLines.shift()
        } else if (firstLine.includes('[!WARNING]')) {
          alertType = 'warning'
          cleanLines.shift()
        }

        parsedBlocks.push({
          type: 'alert',
          alertType,
          text: cleanLines.join('\n').trim(),
        })
      } else if (trimmedBlock.startsWith('$$') && trimmedBlock.endsWith('$$')) {
        parsedBlocks.push({
          type: 'equation',
          text: trimmedBlock.slice(2, -2).trim(),
        })
      } else if (trimmedBlock.startsWith('- ') || trimmedBlock.startsWith('* ')) {
        const listItems = trimmedBlock.split(/\r?\n/).map((item) => item.replace(/^[-\*]\s?/, ''))
        parsedBlocks.push({ type: 'list', items: listItems })
      } else {
        parsedBlocks.push({ type: 'p', text: trimmedBlock })
      }
    })

    if (inTable && tableRows.length > 0) {
      parsedBlocks.push({ type: 'table', rows: [...tableRows] })
    }

    return parsedBlocks
  }, [content])

  const renderInlineLinks = (text: string) => {
    const linkRegex = /(\[.*?\]\(.*?\))/
    const parts = text.split(linkRegex)
    const linkClass = isPaper
      ? 'text-steel-blue hover:underline font-semibold underline-offset-4'
      : 'text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-4 decoration-blue-500/50 hover:decoration-blue-300 transition-colors'

    return parts.map((part, index) => {
      const match = part.match(/\[(.*?)\]\((.*?)\)/)
      if (match) {
        const label = match[1]
        const url = match[2]
        const isExternal = url.startsWith('http') || url.startsWith('www')
        if (isExternal) {
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {label}
            </a>
          )
        }
        return (
          <Link key={index} href={url} className={linkClass}>
            {label}
          </Link>
        )
      }
      return part
    })
  }

  const renderInlineText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/)

    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const cleanBoldText = part.slice(2, -2)
        return (
          <strong
            key={index}
            className={isPaper ? 'font-bold text-stone-900' : 'font-extrabold text-white'}
          >
            {renderInlineLinks(cleanBoldText)}
          </strong>
        )
      }
      return <span key={index}>{renderInlineLinks(part)}</span>
    })
  }

  return (
    <div
      className={
        isPaper
          ? 'space-y-5 text-[15.5px] leading-[1.9] text-stone-800 sm:text-[16.5px]'
          : 'space-y-8 text-zinc-300 leading-relaxed font-light text-sm md:text-base columns-1'
      }
    >
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'h1':
            return (
              <h1
                key={idx}
                className={
                  isPaper
                    ? 'flex items-center gap-3 border-b border-paper-line pb-3 pt-6 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl'
                    : 'text-2xl md:text-4xl font-black text-white pt-10 pb-4 tracking-tight border-b border-zinc-900 flex items-center gap-3'
                }
              >
                <span
                  className={
                    isPaper
                      ? 'h-6 w-1 rounded-full bg-steel-blue'
                      : 'w-1.5 h-8 bg-blue-600 rounded-full'
                  }
                />
                {renderInlineText(block.text)}
              </h1>
            )

          case 'h2':
            return (
              <h2
                key={idx}
                className={
                  isPaper
                    ? 'border-l-4 border-steel-blue pl-3.5 pt-4 text-lg font-bold tracking-tight text-stone-900 sm:text-xl'
                    : 'text-xl md:text-2xl font-bold text-white pt-8 pb-2 tracking-tight border-l-4 border-blue-900 pl-4 flex items-center gap-2'
                }
              >
                {renderInlineText(block.text)}
              </h2>
            )

          case 'h3':
            return (
              <h3
                key={idx}
                className={
                  isPaper
                    ? 'flex items-center gap-2 pt-3 text-base font-bold text-stone-900 sm:text-lg'
                    : 'text-base md:text-lg font-bold text-blue-200 pt-6 flex items-center gap-2'
                }
              >
                <TrendingUp
                  className={isPaper ? 'h-4 w-4 shrink-0 text-steel-blue' : 'w-4 h-4 text-blue-500'}
                />
                {renderInlineText(block.text)}
              </h3>
            )

          case 'p':
            return (
              <p
                key={idx}
                className={
                  isPaper
                    ? 'text-[15.5px] leading-[1.9] text-stone-800 sm:text-[16.5px]'
                    : 'leading-loose text-zinc-300 md:text-[15px]'
                }
              >
                {renderInlineText(block.text)}
              </p>
            )

          case 'list':
            return (
              <ul
                key={idx}
                className={
                  isPaper
                    ? 'my-4 space-y-2.5 rounded-xl border border-paper-line bg-paper-panel/70 p-4'
                    : 'space-y-3.5 pl-1.5 my-6'
                }
              >
                {block.items.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className={
                        isPaper
                          ? 'mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-steel-blue text-xs font-bold text-white'
                          : 'w-5 h-5 rounded-full bg-blue-950/50 border border-blue-900/40 text-blue-400 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5'
                      }
                    >
                      ✓
                    </span>
                    <span
                      className={
                        isPaper
                          ? 'text-[15px] leading-7 text-stone-800 sm:text-base'
                          : 'text-zinc-300 text-sm md:text-[15px] leading-relaxed'
                      }
                    >
                      {renderInlineText(item)}
                    </span>
                  </li>
                ))}
              </ul>
            )

          case 'alert': {
            let config = isPaper
              ? {
                  styles: 'border-steel-blue/30 bg-steel-wash/70 text-stone-900',
                  iconColor: 'text-steel-blue',
                  icon: HelpCircle,
                  title: '補足解説',
                }
              : {
                  styles: 'border-blue-900/40 bg-blue-950/10 text-blue-300',
                  iconColor: 'text-current',
                  icon: HelpCircle,
                  title: '補足解説',
                }

            if (block.alertType === 'tip') {
              config = isPaper
                ? {
                    styles: 'border-emerald-300 bg-emerald-50 text-emerald-950',
                    iconColor: 'text-emerald-700',
                    icon: Sparkles,
                    title: '実践アドバイス',
                  }
                : {
                    styles: 'border-emerald-900/40 bg-emerald-950/10 text-emerald-300',
                    iconColor: 'text-current',
                    icon: Sparkles,
                    title: '実践アドバイス',
                  }
            } else if (block.alertType === 'important') {
              config = isPaper
                ? {
                    styles: 'border-indigo-300 bg-indigo-50 text-indigo-950',
                    iconColor: 'text-indigo-700',
                    icon: Brain,
                    title: '重要ポイント',
                  }
                : {
                    styles: 'border-purple-900/40 bg-purple-950/10 text-purple-300',
                    iconColor: 'text-current',
                    icon: Brain,
                    title: '重要講義',
                  }
            } else if (block.alertType === 'warning') {
              config = isPaper
                ? {
                    styles: 'border-amber-300 bg-amber-50 text-amber-950',
                    iconColor: 'text-amber-700',
                    icon: AlertCircle,
                    title: '注意点',
                  }
                : {
                    styles: 'border-red-950/40 bg-red-950/15 text-red-400',
                    iconColor: 'text-current',
                    icon: AlertCircle,
                    title: '怪我防止・警告',
                  }
            }

            const Icon = config.icon
            return (
              <div
                key={idx}
                className={
                  isPaper
                    ? `my-5 flex items-start gap-3 rounded-xl border p-4 sm:p-5 ${config.styles}`
                    : `my-8 p-5 rounded-xl border backdrop-blur-xl ${config.styles} flex gap-4 items-start shadow-xl shadow-black/10`
                }
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.iconColor}`} />
                <div className="min-w-0">
                  <p className="mb-1 text-sm font-bold">{config.title}</p>
                  <p
                    className={
                      isPaper
                        ? 'whitespace-pre-line text-sm leading-7 sm:text-[15px]'
                        : 'text-xs md:text-sm leading-relaxed text-zinc-300 font-light whitespace-pre-line'
                    }
                  >
                    {renderInlineText(block.text)}
                  </p>
                </div>
              </div>
            )
          }

          case 'equation':
            return (
              <div
                key={idx}
                className={
                  isPaper
                    ? 'my-5 flex flex-col items-center justify-center rounded-xl border border-paper-line bg-paper-panel p-5 text-center'
                    : 'my-8 p-6 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col items-center justify-center text-center shadow-inner'
                }
              >
                <span
                  className={
                    isPaper
                      ? 'mb-2 text-xs font-semibold text-steel-blue'
                      : 'text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-3'
                  }
                >
                  <Dumbbell className="mr-1 inline h-3.5 w-3.5" /> 力学方程式
                </span>
                <div
                  className={
                    isPaper
                      ? 'max-w-full overflow-x-auto whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-base font-bold text-stone-900 border border-paper-line sm:text-lg'
                      : 'text-base md:text-xl font-bold tracking-widest text-white py-2 px-6 bg-zinc-900/50 border border-zinc-850 rounded-lg max-w-full overflow-x-auto whitespace-nowrap'
                  }
                >
                  {block.text}
                </div>
              </div>
            )

          case 'table': {
            const rows = block.rows.filter((r: string) => r.trim() !== '')
            if (rows.length < 2) return null

            const headers = rows[0]
              .split('|')
              .map((h: string) => h.trim())
              .filter(Boolean)
            const dataRows = rows.slice(2).map((row: string) =>
              row
                .split('|')
                .map((c: string) => c.trim())
                .filter(Boolean),
            )

            return (
              <div
                key={idx}
                className={
                  isPaper
                    ? 'my-5 overflow-x-auto rounded-xl border border-paper-line bg-white'
                    : 'my-8 overflow-x-auto border border-zinc-900 rounded-xl shadow-lg shadow-black/30'
                }
              >
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr
                      className={
                        isPaper
                          ? 'border-b border-paper-line bg-paper-panel text-xs font-bold text-stone-700'
                          : 'bg-zinc-950 border-b border-zinc-900 text-xs font-extrabold tracking-wider text-zinc-400'
                      }
                    >
                      {headers.map((header: string, i: number) => (
                        <th key={i} className="px-4 py-3">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm leading-6">
                    {dataRows.map((rowArr: string[], rIdx: number) => (
                      <tr
                        key={rIdx}
                        className={
                          isPaper
                            ? `border-b border-paper-line/70 ${rIdx % 2 === 1 ? 'bg-paper-base/40' : ''}`
                            : `border-b border-zinc-900/50 hover:bg-zinc-900/20 transition-colors ${rIdx % 2 === 0 ? 'bg-zinc-900/10' : 'bg-transparent'}`
                        }
                      >
                        {rowArr.map((cell: string, cIdx: number) => (
                          <td
                            key={cIdx}
                            className={
                              isPaper ? 'px-4 py-3 text-stone-800' : 'px-5 py-4 text-zinc-300 font-light'
                            }
                          >
                            {renderInlineText(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }

          default:
            return null
        }
      })}
    </div>
  )
}
