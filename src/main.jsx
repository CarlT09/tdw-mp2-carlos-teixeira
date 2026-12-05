import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AtlasProvider } from './context/AtlasContext'
import App from './App'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      networkMode: 'always',
      retry: 1,
      retryDelay: 500,
      refetchOnWindowFocus: false,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AtlasProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AtlasProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)
