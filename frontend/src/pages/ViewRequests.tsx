import {useEffect, useState} from 'react'
import {useNavigate, useSearch} from '@tanstack/react-router'
import {Banner} from '../components/Banner'
import {RequestsTable} from '../components/RequestsTable'
import {RequestDetails} from '../components/RequestDetails'
import {PaginationBar} from '../components/PaginationBar'
import {GetRequests, type Request} from "../api"

interface LoadedPage {
    key: string
    requests: Request[]
    at: Date | null
}

const EMPTY: Request[] = []

export function ViewRequests() {
    const navigate = useNavigate({from: '/viewRequests'})
    // The URL is the source of truth for the current page token and the selected request
    const {request_id, nextToken} = useSearch({from: '/viewRequests'})

    const [pageSize, setPageSize] = useState(20)
    const [previousTokens, setPreviousTokens] = useState<(string | undefined)[]>([])
    const [reloadCount, setReloadCount] = useState(0)
    const [loaded, setLoaded] = useState<LoadedPage | null>(null)
    const [lastSelected, setLastSelected] = useState<Request | null>(null)

    // One fetch per distinct (page size, token, manual refresh); stale responses are discarded
    const fetchKey = `${pageSize}|${nextToken ?? ''}|${reloadCount}`
    const isRefreshing = loaded?.key !== fetchKey

    useEffect(() => {
        let cancelled = false
        GetRequests({limit: pageSize, nextToken})
            .then((requests) => {
                if (!cancelled) setLoaded({key: fetchKey, requests, at: new Date()})
            })
            .catch((err) => {
                console.error('Failed to load requests:', err)
                // Keep showing the previous page, but stop the refreshing state
                if (!cancelled) setLoaded((prev) => ({key: fetchKey, requests: prev?.requests ?? EMPTY, at: prev?.at ?? null}))
            })
        return () => {
            cancelled = true
        }
    }, [fetchKey, pageSize, nextToken])

    const requests = loaded?.requests ?? EMPTY

    // Keep the details panel open when paginating away from the selected request
    const foundSelected = request_id ? requests.find((r) => r.id === request_id) : undefined
    if (foundSelected && foundSelected !== lastSelected) {
        setLastSelected(foundSelected)
    }
    const selectedRequest = !request_id
        ? null
        : foundSelected ?? (lastSelected?.id === request_id ? lastSelected : null)

    const goToToken = (token: string | undefined) => {
        void navigate({
            search: (prev) => ({...prev, nextToken: token}),
            replace: true,
        })
    }

    const handleNextPage = () => {
        // Use the ID of the last request as the next token
        if (requests.length > 0) {
            setPreviousTokens([...previousTokens, nextToken])
            goToToken(requests[requests.length - 1].id)
        }
    }

    const handleFirstPage = () => {
        setPreviousTokens([])
        goToToken(undefined)
    }

    const handlePreviousPage = () => {
        const newPreviousTokens = [...previousTokens]
        const previousToken = newPreviousTokens.pop()
        setPreviousTokens(newPreviousTokens)
        goToToken(previousToken)
    }

    const handlePageSizeChange = (size: number) => {
        // Reset to first page when page size changes
        setPageSize(size)
        setPreviousTokens([])
        goToToken(undefined)
    }

    const handleRefresh = () => setReloadCount((n) => n + 1)

    const handleSelectRequest = (request: Request) => {
        void navigate({search: (prev) => ({...prev, request_id: request.id})})
    }

    const handleCloseRequest = () => {
        void navigate({search: (prev) => ({...prev, request_id: undefined})})
    }

    return (
        <div className="min-h-screen bg-gh-bg-primary">
            <Banner title="Request Bin" subtitle="Monitor and inspect HTTP requests" />

            <main className="max-w-[1800px] mx-auto md:p-8 p-4 flex md:flex-row flex-col md:gap-8 gap-4 items-start">
                <div className="flex-1 min-w-0 flex flex-col gap-4 w-full">
                    <RequestsTable
                        requests={requests}
                        onSelectRequest={handleSelectRequest}
                        onRefresh={handleRefresh}
                        lastRefreshed={loaded?.at ?? null}
                        isRefreshing={isRefreshing}
                        selectedRequest={selectedRequest}
                    />

                    <PaginationBar
                        pageSize={pageSize}
                        onPageSizeChange={handlePageSizeChange}
                        onFirstPage={handleFirstPage}
                        onPreviousPage={handlePreviousPage}
                        onNextPage={handleNextPage}
                        hasPreviousPage={previousTokens.length > 0}
                        hasNextPage={requests.length >= pageSize}
                    />
                </div>

                {selectedRequest && (
                    <RequestDetails
                        request={selectedRequest}
                        onClose={handleCloseRequest}
                    />
                )}
            </main>
        </div>
    )
}
