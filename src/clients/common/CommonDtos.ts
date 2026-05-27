export interface PageRequest {
  page: number,
  size: number
}

export interface PageResultDto<T> {
  items: T[],
  pageNumber: number,
  pageSize: number,
  totalElements: number,
  totalPages: number
}