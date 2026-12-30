from uuid import uuid4

document_store: dict[str, str] = {}


def save_document_context(context: str) -> str:
    document_id = str(uuid4())

    document_store[document_id] = context

    return document_id


def get_document_context(document_id: str) -> str | None:
    return document_store.get(document_id)