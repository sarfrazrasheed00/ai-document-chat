import type {
  DocumentUploadResponse,
  DocumentQuestionRequest,
  DocumentQuestionResponse
} from '../types'

const API_BASE_URL = 'http://127.0.0.1:8000/api/documents'

export async function uploadDocument(
  file: File
): Promise<DocumentUploadResponse> {

  const formData = new FormData()

  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      typeof error?.detail === 'string'
        ? error.detail
        : 'Failed to upload document.'
    )
  }

  return response.json()
}

export async function askDocument(
  request: DocumentQuestionRequest
): Promise<DocumentQuestionResponse> {

  const response = await fetch(`${API_BASE_URL}/ask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(request)
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      typeof error?.detail === 'string'
        ? error.detail
        : 'Failed to generate answer.'
    )
  }

  return response.json()
}