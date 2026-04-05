export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export async function fetchApi<T = unknown>(
  route: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${process.env.NEXT_PUBLIC_API_URL || ""}/api${route}`

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP ${response.status}`,
      }
    }

    const data = await response.json()
    return {
      success: true,
      data: data as T,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
