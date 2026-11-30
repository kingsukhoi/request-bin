import { Link } from '@tanstack/react-router'
import { type MouseEvent, useId, useMemo } from 'react'
import type { Request } from '../api'

interface RequestsTableProps {
    requests: Request[]
    onSelectRequest: (request: Request) => void
    onRefresh: () => void
    lastRefreshed: Date | null
    isRefreshing: boolean
    selectedRequest: Request | null
}

const methodColors: Record<string, string> = {
    GET: '#61affe',
    POST: '#49cc90',
    PUT: '#fca130',
    DELETE: '#f93e3e',
    PATCH: '#50e3c2',
}

const getMethodColor = (method: string) => methodColors[method] || '#999'

export function RequestsTable({
    requests,
    onSelectRequest,
    onRefresh,
    lastRefreshed,
    isRefreshing,
    selectedRequest,
}: RequestsTableProps) {
    const headingId = useId()

    // toSorted returns a copy: sorting the prop in place would mutate the parent's state during render
    const sortedRequests = useMemo(
        () => requests.toSorted((a, b) => b.timestamp.getTime() - a.timestamp.getTime()),
        [requests],
    )

    const handleRowClick = (event: MouseEvent<HTMLTableRowElement>, request: Request) => {
        // The path link handles its own navigation (and modifier/middle clicks); don't navigate twice
        if ((event.target as Element).closest('a')) return
        onSelectRequest(request)
    }

    return (
        <div className="bg-gh-bg-secondary rounded-lg p-6 shadow-lg flex-1 min-w-0 min-h-0 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 id={headingId} className="m-0 text-gh-text-primary text-2xl">
                    Incoming Requests
                </h2>
                <div className="flex items-center gap-4">
                    {lastRefreshed && (
                        <span className="text-gh-text-muted text-sm">
                            Last updated: {lastRefreshed.toLocaleTimeString()}
                        </span>
                    )}
                    <button
                        type="button"
                        aria-label="Refresh requests"
                        className={`bg-gh-success text-white border-none w-10 h-10 rounded-md cursor-pointer text-xl font-medium transition-colors flex items-center justify-center hover:bg-gh-success-hover disabled:bg-gray-500 disabled:cursor-not-allowed ${isRefreshing ? 'animate-spin' : ''}`}
                        onClick={onRefresh}
                        disabled={isRefreshing}
                    >
                        <span aria-hidden="true">↻</span>
                    </button>
                </div>
            </div>
            {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard-focusable so keyboard users can scroll it (Safari does not focus scroll containers by default) */}
            <section tabIndex={0} aria-labelledby={headingId} className="flex-1 min-h-0 overflow-auto rounded-lg">
                <table className="w-full border-separate border-spacing-0 bg-gh-bg-primary">
                    <thead className="sticky top-0 z-10 bg-gh-bg-tertiary">
                        <tr>
                            <th className="p-4 text-left font-semibold text-gh-text-primary border-b-2 border-gh-border">
                                Method
                            </th>
                            <th className="p-4 text-left font-semibold text-gh-text-primary border-b-2 border-gh-border">
                                Path
                            </th>
                            <th className="p-4 text-left font-semibold text-gh-text-primary border-b-2 border-gh-border">
                                Timestamp
                            </th>
                            <th className="p-4 text-left font-semibold text-gh-text-primary border-b-2 border-gh-border">
                                IP Address
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedRequests.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="text-center p-12 text-gh-text-muted italic">
                                    No requests yet. Start sending requests to your bin!
                                </td>
                            </tr>
                        ) : (
                            sortedRequests.map((request) => {
                                const isSelected = selectedRequest?.id === request.id
                                return (
                                    <tr
                                        key={request.id}
                                        onClick={(event) => handleRowClick(event, request)}
                                        className={`transition-colors cursor-pointer hover:bg-gh-bg-secondary ${isSelected ? 'bg-gh-bg-tertiary' : ''}`}
                                        style={isSelected ? { boxShadow: 'inset 3px 0 0 #3b82f6' } : undefined}
                                    >
                                        <td className="p-4 text-gh-text-secondary border-b border-gh-border">
                                            <span
                                                className="inline-block px-3 py-1 rounded font-semibold text-sm text-white uppercase"
                                                style={{ backgroundColor: getMethodColor(request.method) }}
                                            >
                                                {request.method}
                                            </span>
                                        </td>
                                        <td className="p-4 font-mono text-gh-accent border-b border-gh-border">
                                            <Link
                                                from="/viewRequests"
                                                to="/viewRequests"
                                                search={(prev) => ({ ...prev, request_id: request.id })}
                                                aria-current={isSelected ? 'true' : undefined}
                                                className="text-gh-accent hover:underline"
                                            >
                                                {request.path}
                                            </Link>
                                        </td>
                                        <td className="p-4 text-gh-text-secondary border-b border-gh-border">
                                            {request.timestamp.toLocaleString()}
                                        </td>
                                        <td className="p-4 text-gh-text-secondary border-b border-gh-border">
                                            {request.sourceIp}
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </section>
        </div>
    )
}
