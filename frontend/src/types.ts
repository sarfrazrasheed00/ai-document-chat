export type SourceReference = {
  id: number;
  reference: string;
  content: string;
};

export type DocumentUploadResponse = {
  message: string
  filename: string
  extension: string
  size: number
  content_type: string
  document_id: string
  total_documents: number
  total_characters: number
}

export type DocumentQuestionRequest = {
  document_id: string
  question: string
}

export type DocumentQuestionResponse = {
  document_id: string
  question: string
  answer: string
}