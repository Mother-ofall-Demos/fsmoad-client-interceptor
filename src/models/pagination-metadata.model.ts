export interface PaginationMetadata {
    page: number;
    limit: number;
    totalPages: number;
    totalRecords: number;
    hasNext: boolean;
    hasPrevious: boolean;
}
