import JsonView from '@uiw/react-json-view'
import { githubDarkTheme } from '@uiw/react-json-view/githubDark'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import type { Request } from '../api'
import type { Header } from '../api/getHeaders.ts'
import { GetHeaders } from '../api/getHeaders.ts'
import type { QueryParam } from '../api/getQueryParams.ts'
import { GetQueryParams } from '../api/getQueryParams.ts'

interface RequestDetailsProps {
    request: Request
    onClose: () => void
}

// Matches Tailwind's `md` breakpoint: side panel at or above it, full-screen modal below it
const DESKTOP_QUERY = '(min-width: 48rem)'

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name)

export function RequestDetails({ request, onClose }: RequestDetailsProps) {
    const titleId = useId()
    const headersCaptionId = useId()
    const queryCaptionId = useId()
    const dialogRef = useRef<HTMLDialogElement>(null)
    const onCloseRef = useRef(onClose)

    const [headers, setHeaders] = useState<Header[]>([])
    const [queryParams, setQueryParams] = useState<QueryParam[]>([])
    const [copyStatus, setCopyStatus] = useState('')
    const copyTimer = useRef<number | undefined>(undefined)
    const lastCopyMessage = useRef('')

    useEffect(() => {
        onCloseRef.current = onClose
    }, [onClose])

    useEffect(() => {
        GetHeaders(request.id).then(setHeaders)
        GetQueryParams(request.id).then(setQueryParams)
    }, [request.id])

    // Open as an inline, non-modal panel on desktop and as a native modal on small screens.
    // The modal gets focus containment, an inert page, Esc and back-gesture dismissal from the browser.
    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return
        const desktop = window.matchMedia(DESKTOP_QUERY)

        const open = () => {
            if (desktop.matches) dialog.show()
            else dialog.showModal()
        }
        // `close` fires asynchronously; if we already reopened it (breakpoint switch), ignore it
        const handleClose = () => {
            if (!dialog.open) onCloseRef.current()
        }
        const handleBreakpointChange = () => {
            dialog.close()
            open()
        }

        open()
        dialog.addEventListener('close', handleClose)
        desktop.addEventListener('change', handleBreakpointChange)
        return () => {
            dialog.removeEventListener('close', handleClose)
            desktop.removeEventListener('change', handleBreakpointChange)
            dialog.close()
        }
    }, [])

    useEffect(() => () => clearTimeout(copyTimer.current), [])

    const sortedHeaders = useMemo(() => headers.toSorted(byName), [headers])
    const sortedQueryParams = useMemo(() => queryParams.toSorted(byName), [queryParams])

    const copyToClipboard = async () => {
        if (!request.content) return

        clearTimeout(copyTimer.current)
        setCopyStatus('')
        let message: 'Copied' | 'Copy failed'
        try {
            await navigator.clipboard.writeText(request.content)
            message = 'Copied'
        } catch (err) {
            console.error('Failed to copy:', err)
            message = 'Copy failed'
        }
        // VoiceOver skips a repeat of the previous message; a trailing no-break space makes it differ
        const announced = message === lastCopyMessage.current ? `${message} ` : message
        lastCopyMessage.current = announced
        setCopyStatus(announced)
        copyTimer.current = window.setTimeout(() => setCopyStatus(''), 2000)
    }

    const copied = copyStatus.startsWith('Copied')
    const copyFailed = copyStatus.startsWith('Copy failed')

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            className="m-0 p-6 bg-gh-bg-secondary text-gh-text-secondary overflow-y-auto
                max-md:inset-0 max-md:w-full max-md:h-full max-md:max-w-none max-md:max-h-none
                md:relative md:inset-x-auto md:flex-1 md:min-w-0 md:w-full md:h-auto md:max-h-none md:rounded-lg md:shadow-lg"
        >
            <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-gh-border gap-4">
                <h2 id={titleId} className="m-0 text-gh-text-primary text-2xl">
                    Request Details
                </h2>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-gh-text-muted">{request.id}</span>
                    <button
                        type="button"
                        aria-label="Close request details"
                        className="bg-gh-danger text-white border-none w-8 h-8 rounded-md cursor-pointer text-2xl leading-none transition-colors flex items-center justify-center hover:bg-gh-danger-hover flex-shrink-0"
                        onClick={() => dialogRef.current?.close()}
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
            </div>
            <div className="grid gap-6">
                <div>
                    <h3 className="text-gh-text-primary mt-0 mb-3 text-lg">Basic Info</h3>
                    <p className="text-gh-text-secondary my-2 leading-relaxed">
                        <strong>Method:</strong> {request.method}
                    </p>
                    <p className="text-gh-text-secondary my-2 leading-relaxed">
                        <strong>Path:</strong> {request.path}
                    </p>
                    <p className="text-gh-text-secondary my-2 leading-relaxed">
                        <strong>Response Code:</strong> {request.responseCode}
                    </p>
                    <p className="text-gh-text-secondary my-2 leading-relaxed">
                        <strong>Timestamp:</strong> {request.timestamp.toLocaleString()}
                    </p>
                    <p className="text-gh-text-secondary my-2 leading-relaxed">
                        <strong>IP Address:</strong> {request.sourceIp}
                    </p>
                </div>

                <div>
                    <h3 id={headersCaptionId} className="text-gh-text-primary mt-0 mb-3 text-lg">
                        Headers
                    </h3>
                    {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard-focusable so keyboard users can scroll it (Safari does not focus scroll containers by default) */}
                    <section tabIndex={0} aria-labelledby={headersCaptionId} className="overflow-x-auto rounded-md">
                        <table className="w-full border-collapse bg-gh-bg-primary">
                            <thead>
                                <tr>
                                    <th className="p-3 text-left font-semibold text-gh-text-primary bg-gh-bg-tertiary border-b-2 border-gh-border">
                                        Name
                                    </th>
                                    <th className="p-3 text-left font-semibold text-gh-text-primary bg-gh-bg-tertiary border-b-2 border-gh-border">
                                        Value
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedHeaders.map((header, index) => (
                                    // biome-ignore lint/suspicious/noArrayIndexKey: stateless rows; index disambiguates identical name/value pairs
                                    <tr key={`${header.name}\u0000${header.value}\u0000${index}`}>
                                        <td className="p-3 text-gh-text-secondary border-b border-gh-border last:border-b-0">
                                            {header.name}
                                        </td>
                                        <td className="p-3 text-gh-text-secondary border-b border-gh-border last:border-b-0">
                                            {header.value}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </div>

                <div>
                    <h3 id={queryCaptionId} className="text-gh-text-primary mt-0 mb-3 text-lg">
                        Query Parameters
                    </h3>
                    {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard-focusable so keyboard users can scroll it (Safari does not focus scroll containers by default) */}
                    <section tabIndex={0} aria-labelledby={queryCaptionId} className="overflow-x-auto rounded-md">
                        <table className="w-full border-collapse bg-gh-bg-primary">
                            <thead>
                                <tr>
                                    <th className="p-3 text-left font-semibold text-gh-text-primary bg-gh-bg-tertiary border-b-2 border-gh-border">
                                        Name
                                    </th>
                                    <th className="p-3 text-left font-semibold text-gh-text-primary bg-gh-bg-tertiary border-b-2 border-gh-border">
                                        Value
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedQueryParams.length > 0 ? (
                                    sortedQueryParams.map((param, index) => (
                                        // biome-ignore lint/suspicious/noArrayIndexKey: stateless rows; index disambiguates identical name/value pairs
                                        <tr key={`${param.name}\u0000${param.value}\u0000${index}`}>
                                            <td className="p-3 text-gh-text-secondary border-b border-gh-border last:border-b-0">
                                                {param.name}
                                            </td>
                                            <td className="p-3 text-gh-text-secondary border-b border-gh-border last:border-b-0">
                                                {param.value}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={2} className="p-3 text-center italic text-gh-text-muted">
                                            No query parameters
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </section>
                </div>

                {request.content && (
                    <div>
                        <div className="flex justify-between items-center mb-3 gap-3">
                            <h3 className="text-gh-text-primary mt-0 mb-0 text-lg">Body</h3>
                            <div className="flex items-center gap-3">
                                {/* Visible feedback and live region in one element, outside the button */}
                                <span
                                    role="status"
                                    className={`text-sm ${copyFailed ? 'text-gh-danger-hover' : 'text-gh-text-muted'}`}
                                >
                                    {copyStatus}
                                </span>
                                <button
                                    type="button"
                                    className="bg-gh-success text-white border-none px-4 py-2 rounded-md cursor-pointer text-sm font-medium transition-colors flex items-center gap-1 hover:bg-gh-success-hover active:scale-95"
                                    onClick={copyToClipboard}
                                >
                                    <span aria-hidden="true">{copied ? '✓' : '📋'}</span> Copy body
                                </button>
                            </div>
                        </div>
                        {(() => {
                            try {
                                // Try to parse as JSON
                                const jsonData = JSON.parse(request.content)
                                return (
                                    <JsonView
                                        value={jsonData}
                                        style={githubDarkTheme}
                                        displayDataTypes={true}
                                        displayObjectSize={true}
                                        enableClipboard={false}
                                        shortenTextAfterLength={50}
                                    />
                                )
                            } catch {
                                // Not JSON, use SyntaxHighlighter for other formats
                                return (
                                    <div className="overflow-hidden max-w-full">
                                        <SyntaxHighlighter
                                            style={vs2015}
                                            wrapLongLines={true}
                                            showLineNumbers={true}
                                            showInlineLineNumbers={true}
                                            PreTag="div"
                                            customStyle={{
                                                background: '#0d1117',
                                                padding: '1rem',
                                                borderRadius: '6px',
                                                border: '1px solid #30363d',
                                                margin: 0,
                                                maxWidth: '100%',
                                                overflow: 'hidden',
                                            }}
                                            codeTagProps={{
                                                style: {
                                                    whiteSpace: 'pre-wrap',
                                                    wordBreak: 'normal',
                                                    overflowWrap: 'break-word',
                                                },
                                            }}
                                        >
                                            {request.content}
                                        </SyntaxHighlighter>
                                    </div>
                                )
                            }
                        })()}
                    </div>
                )}
            </div>
        </dialog>
    )
}
